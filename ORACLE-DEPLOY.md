# Deploy Tantu Backend on Oracle Cloud Free Tier

Complete guide to move the Medusa backend from Render (sleeps after 15 min) to Oracle Cloud Always Free Arm server (runs 24/7, 12 GB RAM).

---

## Phase 1: Create the Oracle Cloud Server

> Follow Steps 1–5 from the Oracle guide you already have. Summary below.

### Step 1: Create Oracle Cloud Account
1. Go to https://signup.cloud.oracle.com
2. Sign up with your email, set password, choose account name
3. **Home Region**: Choose **India South (Hyderabad)** or **India West (Mumbai)** — closest to your users
4. Add credit/debit card (not charged, just verification)
5. Wait for account activation email

### Step 2: Create the Network (VCN)
1. Console → **Networking** → **Virtual Cloud Networks**
2. **Start VCN Wizard** → **Create VCN with Internet Connectivity** → **Start VCN Wizard**
3. Name it `tantu-vcn`, keep default CIDR blocks
4. Click **Next** → **Create** → **View VCN**

### Step 3: Create the Arm Server
1. Console → **Compute** → **Instances** → **Create Instance**
2. Name: `tantu-backend`
3. Image: **Oracle Linux 9** (default)
4. Shape: **VM.Standard.A1.Flex** → **2 OCPUs, 12 GB RAM**
5. Network: Select `tantu-vcn`, public subnet, **Assign public IPv4** ✓
6. SSH keys: **Generate key pair** → **Save Private Key** + **Save Public Key**
   - Save both files somewhere safe. You CANNOT recover the private key later.
7. Boot volume: 50 GB (default), in-transit encryption ✓
8. Click **Create** → Wait until status shows **Running**
9. Note the **Public IP Address** from the instance page

### Step 4: Open Firewall Ports
1. Go to **Networking** → **Virtual Cloud Networks** → `tantu-vcn`
2. Click **Public Subnet** → **Default Security List**
3. **Add Ingress Rules** — add these two rules:

| Stateless | Source CIDR | Protocol | Dest Port | Description |
|-----------|-------------|----------|-----------|-------------|
| ✓ | 0.0.0.0/0 | TCP | 80 | Allow HTTP |
| ✓ | 0.0.0.0/0 | TCP | 443 | Allow HTTPS |

> We'll use Nginx as a reverse proxy on port 80/443, so we don't need to expose port 9000 directly.

### Step 5: Connect via SSH
On your computer (Terminal on Mac/Linux, PowerShell on Windows):

```bash
# Go to folder where you saved the private key
cd Downloads

# Make key read-only (Mac/Linux)
chmod 400 ssh-key-*.key

# Connect (replace <public-ip> with your server's IP)
ssh -i ssh-key-*.key opc@<public-ip>

# Type 'yes' at the fingerprint prompt
```

You're now on the server. All remaining commands run here.

---

## Phase 2: Install Software on the Server

Run these commands one by one after SSH-ing in.

### Step 6: Update the System
```bash
sudo dnf update -y
```

### Step 7: Install Node.js 22
```bash
# Add NodeSource repo for Node.js 22
curl -fsSL https://rpm.nodesource.com/setup_22.x | sudo bash -

# Install Node.js
sudo dnf install -y nodejs

# Verify
node --version
# Should show v22.x.x
```

### Step 8: Install pnpm
```bash
# Install pnpm globally
sudo npm install -g pnpm@9.15.0

# Verify
pnpm --version
# Should show 9.15.0
```

### Step 9: Install PostgreSQL 16
```bash
# Install PostgreSQL
sudo dnf install -y @postgresql:16-server

# Initialize the database
sudo postgresql-setup --initdb

# Start and enable PostgreSQL
sudo systemctl enable postgresql
sudo systemctl start postgresql

# Create the tantu database and user
sudo -u postgres psql -c "CREATE USER tantu WITH PASSWORD '<DB_PASSWORD>';"
sudo -u postgres psql -c "CREATE DATABASE tantu OWNER tantu;"
sudo -u postgres psql -c "ALTER USER tantu CREATEDB;"

# Allow password login (edit pg_hba.conf)
sudo sed -i 's/ident$/md5/' /var/lib/pgsql/data/pg_hba.conf
sudo systemctl restart postgresql

# Test the connection
psql -U tantu -d tantu -h localhost -c "SELECT 1;"
# Enter the DB password when prompted. Should show "1".
```

> **IMPORTANT**: Replace `<DB_PASSWORD>` with a strong password. Write it down — you'll need it for the .env file.

### Step 10: Install Git and Build Tools
```bash
sudo dnf install -y git gcc-c++ make
```

---

## Phase 3: Deploy the Medusa Backend

### Step 11: Clone the Repository
```bash
# Create app directory
sudo mkdir -p /opt/tantu
sudo chown opc:opc /opt/tantu
cd /opt/tantu

# Clone the repo
git clone https://github.com/vabjosh/vabjosh.git .
```

### Step 12: Install Dependencies
```bash
cd /opt/tantu

# Install all dependencies
pnpm install

# Navigate to backend
cd apps/backend
```

### Step 13: Create the Environment File
```bash
cp /opt/tantu/apps/backend/.env.template /opt/tantu/apps/backend/.env
nano /opt/tantu/apps/backend/.env
```

Fill in these values in the `.env` file:

```
# Database — LOCAL PostgreSQL (no more Neon cold starts)
DATABASE_URL=postgresql://tantu:<DB_PASSWORD>@localhost:5432/tantu

# Backend URL — replace <PUBLIC_IP> with your Oracle server's IP
MEDUSA_BACKEND_URL=http://<PUBLIC_IP>

# Admin
MEDUSA_ADMIN_ONBOARDING_TYPE=nextjs
DISABLE_MEDUSA_ADMIN=true

# Auth — replace <PUBLIC_IP> and <STOREFRONT_URL> with your values
AUTH_CORS=http://<PUBLIC_IP>,<STOREFRONT_URL>,http://localhost:8000
STORE_CORS=http://<PUBLIC_IP>,<STOREFRONT_URL>,http://localhost:8000
ADMIN_CORS=http://<PUBLIC_IP>,<STOREFRONT_URL>,http://localhost:8000

# Cookie & JWT secrets — generate with: openssl rand -hex 32
COOKIE_SECRET=<run openssl rand -hex 32>
JWT_SECRET=<run openssl rand -hex 32>
```

Save and exit nano (`Ctrl+X`, `Y`, `Enter`).
```

> **IMPORTANT**: Replace all `<PLACEHOLDER>` values with your actual values. Generate secrets with `openssl rand -hex 32`.

### Step 14: Run Migrations and Seed Data
```bash
cd /opt/tantu/apps/backend

# Run database migrations
pnpm medusa db:migrate

# Create admin user (use your own email and a strong password)
pnpm medusa user -e <ADMIN_EMAIL> -p <ADMIN_PASSWORD>

# Seed initial data (products, categories, etc.)
pnpm medusa exec src/migration-scripts/initial-data-seed.ts
```

### Step 15: Test the Backend
```bash
cd /opt/tantu/apps/backend

# Start Medusa (test run)
pnpm medusa start
```

Open `http://<public-ip>:9000/health` in your browser. You should see `OK`.

Press `Ctrl+C` to stop it after confirming it works.

---

## Phase 4: Set Up as a Service (Runs Forever)

### Step 16: Create a Systemd Service
```bash
sudo tee /etc/systemd/system/tantu-backend.service > /dev/null << 'SERVICE'
[Unit]
Description=Tantu Medusa Backend
After=network.target postgresql.service
Wants=postgresql.service

[Service]
Type=simple
User=opc
WorkingDirectory=/opt/tantu/apps/backend
ExecStart=/usr/bin/node node_modules/.bin/medusa start
Restart=always
RestartSec=10
Environment=NODE_ENV=production

# Load environment from .env
EnvironmentFile=/opt/tantu/apps/backend/.env

# Logging
StandardOutput=journal
StandardError=journal
SyslogIdentifier=tantu-backend

[Install]
WantedBy=multi-user.target
SERVICE

# Reload systemd, enable and start the service
sudo systemctl daemon-reload
sudo systemctl enable tantu-backend
sudo systemctl start tantu-backend

# Check it's running
sudo systemctl status tantu-backend
```

It should show `active (running)`. The backend now starts automatically on boot.

### Step 17: Set Up Nginx Reverse Proxy
```bash
# Install Nginx
sudo dnf install -y nginx

# Configure reverse proxy
sudo tee /etc/nginx/conf.d/tantu.conf > /dev/null << 'NGINX'
server {
    listen 80;
    server_name _;

    # Health check
    location /health {
        proxy_pass http://127.0.0.1:9000;
    }

    # API
    location / {
        proxy_pass http://127.0.0.1:9000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_read_timeout 300s;
        proxy_send_timeout 300s;
    }
}
NGINX

# Remove default config that conflicts
sudo sed -i '/listen.*80/,/}/d' /etc/nginx/nginx.conf 2>/dev/null || true

# Enable and start Nginx
sudo systemctl enable nginx
sudo systemctl start nginx

# Open the server's internal firewall
sudo firewall-cmd --add-service=http --permanent
sudo firewall-cmd --add-service=https --permanent
sudo firewall-cmd --reload
```

Test: Open `http://<public-ip>/health` in your browser. Should show `OK`.

---

## Phase 5: Connect the Storefront

### Step 18: Update Vercel Environment Variables
1. Go to **Vercel Dashboard** → **tantu-storefront** → **Settings** → **Environment Variables**
2. Update these variables:

| Variable | New Value |
|----------|-----------|
| `NEXT_PUBLIC_MEDUSA_BACKEND_URL` | `http://<PUBLIC_IP>` |
| `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY` | *(get from new DB — see Step 19)* |

3. **Redeploy**: Go to **Deployments** tab → click the latest → **Redeploy**

### Step 19: Get the New Publishable Key
Since you have a fresh database, you need the new publishable key:

```bash
# On the Oracle server
cd /opt/tantu/apps/backend
psql -U tantu -d tantu -h localhost -c "SELECT token FROM api_key WHERE type = 'publishable';"
```

Copy this value and paste it into Vercel's `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY`.

---

## Phase 6: Useful Commands

### Check Backend Logs
```bash
# Live logs
sudo journalctl -u tantu-backend -f

# Last 100 lines
sudo journalctl -u tantu-backend -n 100
```

### Restart the Backend
```bash
sudo systemctl restart tantu-backend
```

### Update the Code
```bash
cd /opt/tantu
git pull origin main
pnpm install
cd apps/backend
pnpm medusa db:migrate
sudo systemctl restart tantu-backend
```

### Check Disk Usage
```bash
df -h
```

### Check Memory
```bash
free -h
```

---

## Optional: Add HTTPS with Let's Encrypt

If you get a domain name (e.g., `api.tantu.in`), you can add free HTTPS:

```bash
# Install certbot
sudo dnf install -y certbot python3-certbot-nginx

# Get certificate (replace with your domain)
sudo certbot --nginx -d api.tantu.in

# Auto-renewal is set up automatically
sudo certbot renew --dry-run
```

Before this, point your domain's DNS A record to your Oracle server's public IP.

---

## Checklist

- [ ] Oracle Cloud account created
- [ ] VCN and server created (Step 2-3)
- [ ] Ports 80 and 443 opened in security list (Step 4)
- [ ] SSH working (Step 5)
- [ ] Node.js 22, pnpm, PostgreSQL installed (Steps 7-9)
- [ ] Repo cloned and dependencies installed (Steps 11-12)
- [ ] .env configured with correct values (Step 13)
- [ ] Migrations run, admin user created (Step 14)
- [ ] Backend tested at /health (Step 15)
- [ ] Systemd service running (Step 16)
- [ ] Nginx reverse proxy working (Step 17)
- [ ] Vercel env vars updated (Step 18)
- [ ] Publishable key copied to Vercel (Step 19)
- [ ] Storefront loading with products (final test)

---

## What This Gets You

| | Render Free | Oracle Free |
|---|---|---|
| **Uptime** | Sleeps after 15 min | Runs 24/7 |
| **RAM** | ~512 MB | 12 GB |
| **CPU** | Shared | 2 dedicated OCPUs |
| **Cold start** | 30-60 seconds | None |
| **Database** | External (Neon) | Local PostgreSQL |
| **Disk** | Minimal | 50 GB (up to 200 GB) |
| **Cost** | Free | Free |
