# Deployment Guide — Tantu by Ladachi Silk

Three free-tier services:

| Service | Purpose | Free tier |
|---------|---------|-----------|
| **Neon** | PostgreSQL database | 0.5 GB storage, always free |
| **Railway** | Medusa backend (Node.js) | $5 free credit/month |
| **Vercel** | Next.js storefront | Hobby plan, free |

---

## Step 1: Create Neon Database

1. Go to [neon.tech](https://neon.tech) and sign up (use Google/GitHub)
2. Click **Create Project**
   - Project name: `tantu`
   - Region: pick the closest to your users (e.g. **Asia Pacific (Singapore)**)
3. Copy the **connection string** — it looks like:
   ```
   postgresql://neondb_owner:AbCdEf123@ep-cool-name-123456.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
   ```
4. Keep this tab open — you need this URL for Railway

---

## Step 2: Deploy Backend on Railway

1. Go to [railway.app](https://railway.app) and sign up with GitHub
2. Click **New Project** → **Deploy from GitHub repo**
3. Select `vabjosh/vabjosh`
4. Go to the service **Settings**:
   - Dockerfile Path: `apps/backend/Dockerfile`
   - Root directory: `/`
5. Go to **Variables** tab and add:

   | Variable | Value |
   |----------|-------|
   | `DATABASE_URL` | *(paste Neon connection string from Step 1)* |
   | `JWT_SECRET` | *(generate one — see below)* |
   | `COOKIE_SECRET` | *(generate one — see below)* |
   | `STORE_CORS` | `https://your-storefront.vercel.app` *(update after Vercel deploy)* |
   | `ADMIN_CORS` | `https://your-railway-url.up.railway.app` |
   | `AUTH_CORS` | `https://your-storefront.vercel.app,https://your-railway-url.up.railway.app` |

6. Click **Deploy**
7. Once deployed, copy the public URL (Settings → Networking → Public URL)

### Generate Secrets

PowerShell:
```powershell
-join ((1..32) | ForEach-Object { '{0:x2}' -f (Get-Random -Maximum 256) })
```

Bash/macOS:
```bash
openssl rand -hex 32
```

---

## Step 3: Create Admin User & Get Publishable Key

After the backend is deployed and running:

1. In Railway dashboard, open your service → click **Shell** (or use the CLI)
2. Run:
   ```
   npx medusa user -e admin@vabjosh.com -p admin123456
   ```
3. Open `https://<your-railway-url>/app` in your browser
4. Log in with the credentials above
5. Go to **Settings** → **Publishable API Keys**
6. Copy the key (starts with `pk_`)

---

## Step 4: Deploy Storefront on Vercel

1. Go to [vercel.com](https://vercel.com) and sign up with GitHub
2. Click **Add New** → **Project** → Import `vabjosh/vabjosh`
3. Configure:
   - **Framework Preset**: Next.js
   - **Root Directory**: `apps/storefront`
4. Add **Environment Variables**:

   | Variable | Value |
   |----------|-------|
   | `NEXT_PUBLIC_MEDUSA_BACKEND_URL` | `https://<your-railway-url>` |
   | `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY` | `pk_...` *(from Step 3)* |
   | `NEXT_PUBLIC_BASE_URL` | `https://<your-vercel-url>` *(update after first deploy)* |
   | `NEXT_PUBLIC_DEFAULT_REGION` | `in` |
   | `REVALIDATE_SECRET` | *(any random string)* |

5. Click **Deploy**

---

## Step 5: Update CORS (Important!)

After both are deployed, go back to Railway Variables and update CORS with the actual Vercel URL:

```
STORE_CORS=https://tantu-by-ladachi-silk.vercel.app
ADMIN_CORS=https://tantu-by-ladachi-silk.vercel.app,https://your-railway-url.up.railway.app
AUTH_CORS=https://tantu-by-ladachi-silk.vercel.app,https://your-railway-url.up.railway.app
```

Railway auto-redeploys on variable changes.

---

## Optional: Add Redis (improves performance)

In Railway: click **New** → **Database** → **Redis**, then add `REDIS_URL` to the backend variables.

## Optional: Custom Domain

- **Vercel**: Project Settings → Domains
- **Railway**: Service Settings → Networking → Custom Domain

---

## URLs after deployment

- **Storefront**: `https://your-storefront.vercel.app`
- **Backend API**: `https://your-railway-url.up.railway.app`
- **Admin Panel**: `https://your-railway-url.up.railway.app/app`

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Build fails on Railway | Check logs; ensure `DATABASE_URL` is set |
| "Invalid publishable key" | Update `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY` in Vercel, redeploy |
| CORS errors in browser | Update CORS vars on Railway with exact Vercel URL (no trailing slash) |
| 500 on add to cart | Ensure backend has seeded data and publishable key matches |
| Neon connection timeout | Free tier suspends after 5 min idle; first request wakes it (~1-2s) |
