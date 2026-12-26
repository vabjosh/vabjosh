#Requires -RunAsAdministrator
# ============================================================
# Tantu Backend — Windows IIS Setup Script
# Run this in PowerShell as Administrator
# ============================================================

$ErrorActionPreference = "Stop"
$PROJECT_DIR = "$env:USERPROFILE\tantu"
$BACKEND_DIR = "$PROJECT_DIR\apps\backend"
$REPO_URL = "https://github.com/vabjosh/vabjosh.git"

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "  Tantu Backend — Windows Setup" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

# ------------------------------------------------------------
# STEP 1: Check prerequisites
# ------------------------------------------------------------
Write-Host "[1/10] Checking prerequisites..." -ForegroundColor Yellow

# Check Node.js
if (!(Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "  Node.js not found. Installing via winget..." -ForegroundColor Red
    winget install OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements
    $env:Path = [System.Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path", "User")
}
$nodeVersion = node --version
Write-Host "  Node.js: $nodeVersion" -ForegroundColor Green

# Check Git
if (!(Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "  Git not found. Installing via winget..." -ForegroundColor Red
    winget install Git.Git --accept-source-agreements --accept-package-agreements
    $env:Path = [System.Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path", "User")
}
Write-Host "  Git: $(git --version)" -ForegroundColor Green

# Install pnpm
if (!(Get-Command pnpm -ErrorAction SilentlyContinue)) {
    Write-Host "  Installing pnpm..." -ForegroundColor Red
    npm install -g pnpm@9.15.0
}
Write-Host "  pnpm: $(pnpm --version)" -ForegroundColor Green

Write-Host "  Prerequisites OK`n" -ForegroundColor Green

# ------------------------------------------------------------
# STEP 2: Install PostgreSQL
# ------------------------------------------------------------
Write-Host "[2/10] Checking PostgreSQL..." -ForegroundColor Yellow

$pgInstalled = Get-Service -Name "postgresql*" -ErrorAction SilentlyContinue
if (!$pgInstalled) {
    Write-Host "  PostgreSQL not found." -ForegroundColor Red
    Write-Host "  Please install PostgreSQL manually:" -ForegroundColor Red
    Write-Host "    1. Download from https://www.postgresql.org/download/windows/" -ForegroundColor White
    Write-Host "    2. Run the installer, keep default port 5432" -ForegroundColor White
    Write-Host "    3. Set a password for the 'postgres' user" -ForegroundColor White
    Write-Host "    4. Finish install, then re-run this script" -ForegroundColor White
    Write-Host ""
    Read-Host "Press Enter after installing PostgreSQL"

    $pgInstalled = Get-Service -Name "postgresql*" -ErrorAction SilentlyContinue
    if (!$pgInstalled) {
        Write-Host "  PostgreSQL still not detected. Exiting." -ForegroundColor Red
        exit 1
    }
}
Write-Host "  PostgreSQL service found`n" -ForegroundColor Green

# ------------------------------------------------------------
# STEP 3: Get database password
# ------------------------------------------------------------
Write-Host "[3/10] Database setup..." -ForegroundColor Yellow

$DB_PASSWORD = Read-Host "  Enter your PostgreSQL 'postgres' user password"
if ([string]::IsNullOrEmpty($DB_PASSWORD)) {
    Write-Host "  Password cannot be empty. Exiting." -ForegroundColor Red
    exit 1
}

# Find psql
$psqlPath = Get-Command psql -ErrorAction SilentlyContinue
if (!$psqlPath) {
    $pgDirs = Get-ChildItem "C:\Program Files\PostgreSQL" -ErrorAction SilentlyContinue
    if ($pgDirs) {
        $latestPg = $pgDirs | Sort-Object Name -Descending | Select-Object -First 1
        $env:Path += ";$($latestPg.FullName)\bin"
    }
}

# Create database
Write-Host "  Creating 'tantu' database..." -ForegroundColor White
$env:PGPASSWORD = $DB_PASSWORD
try {
    psql -U postgres -h localhost -c "CREATE DATABASE tantu;" 2>$null
    Write-Host "  Database 'tantu' created" -ForegroundColor Green
} catch {
    Write-Host "  Database 'tantu' may already exist (OK)" -ForegroundColor Yellow
}
Remove-Item Env:\PGPASSWORD -ErrorAction SilentlyContinue

Write-Host "  Database ready`n" -ForegroundColor Green

# ------------------------------------------------------------
# STEP 4: Clone the repository
# ------------------------------------------------------------
Write-Host "[4/10] Cloning repository..." -ForegroundColor Yellow

if (Test-Path $PROJECT_DIR) {
    Write-Host "  Project directory exists, pulling latest..." -ForegroundColor White
    Push-Location $PROJECT_DIR
    git pull origin main
    Pop-Location
} else {
    git clone $REPO_URL $PROJECT_DIR
}
Write-Host "  Repository ready`n" -ForegroundColor Green

# ------------------------------------------------------------
# STEP 5: Install dependencies
# ------------------------------------------------------------
Write-Host "[5/10] Installing dependencies..." -ForegroundColor Yellow

Push-Location $PROJECT_DIR
pnpm install
Pop-Location
Write-Host "  Dependencies installed`n" -ForegroundColor Green

# ------------------------------------------------------------
# STEP 6: Create .env file
# ------------------------------------------------------------
Write-Host "[6/10] Creating environment file..." -ForegroundColor Yellow

$COOKIE_SECRET = -join ((65..90) + (97..122) + (48..57) | Get-Random -Count 32 | ForEach-Object { [char]$_ })
$JWT_SECRET = -join ((65..90) + (97..122) + (48..57) | Get-Random -Count 32 | ForEach-Object { [char]$_ })

$STOREFRONT_URL = Read-Host "  Enter your Vercel storefront URL (e.g. https://tantu-storefront-three.vercel.app)"
if ([string]::IsNullOrEmpty($STOREFRONT_URL)) {
    $STOREFRONT_URL = "http://localhost:8000"
}

$envContent = @"
DATABASE_URL=postgresql://postgres:${DB_PASSWORD}@localhost:5432/tantu
MEDUSA_BACKEND_URL=http://localhost:9000
MEDUSA_ADMIN_ONBOARDING_TYPE=nextjs
DISABLE_MEDUSA_ADMIN=true
STORE_CORS=${STOREFRONT_URL},http://localhost:8000
AUTH_CORS=${STOREFRONT_URL},http://localhost:8000
ADMIN_CORS=${STOREFRONT_URL},http://localhost:8000
COOKIE_SECRET=${COOKIE_SECRET}
JWT_SECRET=${JWT_SECRET}
"@

$envPath = Join-Path $BACKEND_DIR ".env"
$envContent | Out-File -FilePath $envPath -Encoding UTF8 -NoNewline
Write-Host "  .env created at $envPath`n" -ForegroundColor Green

# ------------------------------------------------------------
# STEP 7: Run migrations and seed
# ------------------------------------------------------------
Write-Host "[7/10] Running database migrations..." -ForegroundColor Yellow

Push-Location $BACKEND_DIR
pnpm medusa db:migrate
Write-Host "  Migrations complete" -ForegroundColor Green

Write-Host "  Creating admin user..." -ForegroundColor White
$ADMIN_EMAIL = Read-Host "  Enter admin email"
$ADMIN_PASS = Read-Host "  Enter admin password"
pnpm medusa user -e $ADMIN_EMAIL -p $ADMIN_PASS

Write-Host "  Seeding initial data..." -ForegroundColor White
pnpm medusa exec src/migration-scripts/initial-data-seed.ts
Pop-Location

Write-Host "  Database seeded`n" -ForegroundColor Green

# ------------------------------------------------------------
# STEP 8: Enable IIS with reverse proxy
# ------------------------------------------------------------
Write-Host "[8/10] Configuring IIS..." -ForegroundColor Yellow

# Enable IIS
$iisFeature = Get-WindowsOptionalFeature -Online -FeatureName IIS-WebServerRole -ErrorAction SilentlyContinue
if ($iisFeature.State -ne "Enabled") {
    Write-Host "  Enabling IIS..." -ForegroundColor White
    Enable-WindowsOptionalFeature -Online -FeatureName IIS-WebServerRole -NoRestart
    Enable-WindowsOptionalFeature -Online -FeatureName IIS-WebServer -NoRestart
    Enable-WindowsOptionalFeature -Online -FeatureName IIS-WebSockets -NoRestart
    Enable-WindowsOptionalFeature -Online -FeatureName IIS-ManagementConsole -NoRestart
}
Write-Host "  IIS enabled" -ForegroundColor Green

Write-Host ""
Write-Host "  ** Manual step required **" -ForegroundColor Red
Write-Host "  Install these two IIS modules (download and run each):" -ForegroundColor White
Write-Host "    1. URL Rewrite:  https://www.iis.net/downloads/microsoft/url-rewrite" -ForegroundColor White
Write-Host "    2. ARR:          https://www.iis.net/downloads/microsoft/application-request-routing" -ForegroundColor White
Write-Host ""
Read-Host "Press Enter after installing both modules"

# Configure IIS reverse proxy via web.config
$iisWebConfig = @"
<?xml version="1.0" encoding="UTF-8"?>
<configuration>
    <system.webServer>
        <rewrite>
            <rules>
                <rule name="ReverseProxyToMedusa" stopProcessing="true">
                    <match url="(.*)" />
                    <action type="Rewrite" url="http://localhost:9000/{R:1}" />
                </rule>
            </rules>
        </rewrite>
    </system.webServer>
</configuration>
"@

$iisWebConfig | Out-File -FilePath "C:\inetpub\wwwroot\web.config" -Encoding UTF8
Write-Host "  IIS reverse proxy configured`n" -ForegroundColor Green

# ------------------------------------------------------------
# STEP 9: Install pm2 and start backend
# ------------------------------------------------------------
Write-Host "[9/10] Setting up backend service..." -ForegroundColor Yellow

npm install -g pm2

Push-Location $BACKEND_DIR
pm2 start "node_modules/.bin/medusa" --name "tantu-backend" -- start
pm2 save
Pop-Location

Write-Host "  Backend running via pm2`n" -ForegroundColor Green

# ------------------------------------------------------------
# STEP 10: Install and start Cloudflare Tunnel
# ------------------------------------------------------------
Write-Host "[10/10] Setting up Cloudflare Tunnel..." -ForegroundColor Yellow

if (!(Get-Command cloudflared -ErrorAction SilentlyContinue)) {
    Write-Host "  Installing cloudflared..." -ForegroundColor White
    winget install cloudflare.cloudflared --accept-source-agreements --accept-package-agreements
    $env:Path = [System.Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path", "User")
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  SETUP COMPLETE!" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "  To start the tunnel, open a NEW PowerShell and run:" -ForegroundColor White
Write-Host "    cloudflared tunnel --url http://localhost:80" -ForegroundColor Green
Write-Host ""
Write-Host "  Copy the https://...trycloudflare.com URL and:" -ForegroundColor White
Write-Host "    1. Go to Vercel > tantu-storefront > Settings > Environment Variables" -ForegroundColor White
Write-Host "    2. Set NEXT_PUBLIC_MEDUSA_BACKEND_URL to that URL" -ForegroundColor White
Write-Host "    3. Redeploy the storefront" -ForegroundColor White
Write-Host ""
Write-Host "  Daily commands:" -ForegroundColor Yellow
Write-Host "    Start backend:   pm2 start tantu-backend" -ForegroundColor White
Write-Host "    Stop backend:    pm2 stop tantu-backend" -ForegroundColor White
Write-Host "    View logs:       pm2 logs tantu-backend" -ForegroundColor White
Write-Host "    Start tunnel:    cloudflared tunnel --url http://localhost:80" -ForegroundColor White
Write-Host ""
Write-Host "  Get publishable key:" -ForegroundColor Yellow
$env:PGPASSWORD = $DB_PASSWORD
Write-Host "    psql -U postgres -h localhost -d tantu -c `"SELECT token FROM api_key WHERE type = 'publishable';`"" -ForegroundColor White
Remove-Item Env:\PGPASSWORD -ErrorAction SilentlyContinue
Write-Host ""
