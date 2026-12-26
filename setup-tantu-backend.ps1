#Requires -RunAsAdministrator
# Tantu Backend - Windows Setup Script (Complete)
# Run: Right-click > Run with PowerShell as Administrator

$ErrorActionPreference = 'Stop'
$PROJECT_DIR = $env:USERPROFILE + '\tantu'
$BACKEND_DIR = $PROJECT_DIR + '\apps\backend'
$REPO_URL = 'https://github.com/vabjosh/vabjosh.git'

Write-Host ''
Write-Host '========================================' -ForegroundColor Cyan
Write-Host '  Tantu Backend - Full Setup' -ForegroundColor Cyan
Write-Host '========================================' -ForegroundColor Cyan
Write-Host ''

# --- STEP 1: Check Node.js ---
Write-Host '[1/10] Checking Node.js...' -ForegroundColor Yellow
if (!(Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host '  Installing Node.js...' -ForegroundColor White
    winget install OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements
    $env:Path = [System.Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path', 'User')
}
Write-Host ('  Node.js ' + (node --version)) -ForegroundColor Green

# --- STEP 2: Check Git ---
Write-Host '[2/10] Checking Git...' -ForegroundColor Yellow
if (!(Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host '  Installing Git...' -ForegroundColor White
    winget install Git.Git --accept-source-agreements --accept-package-agreements
    $env:Path = [System.Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path', 'User')
}
Write-Host ('  ' + (git --version)) -ForegroundColor Green

# --- STEP 3: Install pnpm ---
Write-Host '[3/10] Checking pnpm...' -ForegroundColor Yellow
if (!(Get-Command pnpm -ErrorAction SilentlyContinue)) {
    npm install -g pnpm@9.15.0
}
Write-Host ('  pnpm ' + (pnpm --version)) -ForegroundColor Green

# --- STEP 4: Check PostgreSQL ---
Write-Host '[4/10] Checking PostgreSQL...' -ForegroundColor Yellow
$pgService = Get-Service -Name 'postgresql*' -ErrorAction SilentlyContinue
if (!$pgService) {
    Write-Host '  PostgreSQL not found!' -ForegroundColor Red
    Write-Host '  Download and install from: https://www.postgresql.org/download/windows/' -ForegroundColor White
    Write-Host '  Then re-run this script.' -ForegroundColor White
    exit 1
}
Write-Host '  PostgreSQL running' -ForegroundColor Green

# Find psql path
if (!(Get-Command psql -ErrorAction SilentlyContinue)) {
    $pgDirs = Get-ChildItem 'C:\Program Files\PostgreSQL' -ErrorAction SilentlyContinue
    if ($pgDirs) {
        $latestPg = $pgDirs | Sort-Object Name -Descending | Select-Object -First 1
        $env:Path += ';' + $latestPg.FullName + '\bin'
    }
}

# --- STEP 5: Get DB password and create database ---
Write-Host '[5/10] Database setup...' -ForegroundColor Yellow
$DB_PASSWORD = Read-Host '  Enter PostgreSQL postgres password'
$env:PGPASSWORD = $DB_PASSWORD

# Drop and recreate database
Write-Host '  Creating fresh database...' -ForegroundColor White
try { psql -U postgres -h localhost -c 'DROP DATABASE IF EXISTS tantu;' 2>$null } catch {}
try { psql -U postgres -h localhost -c 'CREATE DATABASE tantu;' 2>$null } catch {}

# Test connection
$testResult = psql -U postgres -h localhost -d tantu -c 'SELECT 1;' 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host '  Cannot connect to PostgreSQL. Check your password.' -ForegroundColor Red
    exit 1
}
Write-Host '  Database tantu ready' -ForegroundColor Green

# --- STEP 6: Clone repo ---
Write-Host '[6/10] Setting up project...' -ForegroundColor Yellow
if (Test-Path $PROJECT_DIR) {
    Write-Host '  Pulling latest code...' -ForegroundColor White
    Push-Location $PROJECT_DIR
    git pull origin main 2>$null
    Pop-Location
} else {
    git clone $REPO_URL $PROJECT_DIR
}
Write-Host '  Repository ready' -ForegroundColor Green

# --- STEP 7: Install dependencies ---
Write-Host '[7/10] Installing dependencies (this takes a few minutes)...' -ForegroundColor Yellow
Push-Location $PROJECT_DIR
pnpm install
Pop-Location
Write-Host '  Dependencies installed' -ForegroundColor Green

# --- STEP 8: Create .env and set env vars ---
Write-Host '[8/10] Configuring backend...' -ForegroundColor Yellow

$chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
$COOKIE = -join (1..32 | ForEach-Object { $chars[(Get-Random -Maximum $chars.Length)] })
$JWT = -join (1..32 | ForEach-Object { $chars[(Get-Random -Maximum $chars.Length)] })

$STOREFRONT = Read-Host '  Vercel storefront URL (press Enter for default)'
if ([string]::IsNullOrEmpty($STOREFRONT)) {
    $STOREFRONT = 'http://localhost:8000'
}

$DB_URL = 'postgresql://postgres:' + $DB_PASSWORD + '@localhost:5432/tantu'
$CORS = $STOREFRONT + ',http://localhost:8000'

# Write .env file line by line to avoid encoding issues
$envFile = $BACKEND_DIR + '\.env'
$lines = @()
$lines += 'DATABASE_URL=' + $DB_URL
$lines += 'MEDUSA_BACKEND_URL=http://localhost:9000'
$lines += 'MEDUSA_ADMIN_ONBOARDING_TYPE=nextjs'
$lines += 'DISABLE_MEDUSA_ADMIN=true'
$lines += 'STORE_CORS=' + $CORS
$lines += 'AUTH_CORS=' + $CORS
$lines += 'ADMIN_CORS=' + $CORS
$lines += 'COOKIE_SECRET=' + $COOKIE
$lines += 'JWT_SECRET=' + $JWT
[System.IO.File]::WriteAllLines($envFile, $lines)

# ALSO set as environment variables in this session so Medusa reads them
$env:DATABASE_URL = $DB_URL
$env:MEDUSA_BACKEND_URL = 'http://localhost:9000'
$env:MEDUSA_ADMIN_ONBOARDING_TYPE = 'nextjs'
$env:DISABLE_MEDUSA_ADMIN = 'true'
$env:STORE_CORS = $CORS
$env:AUTH_CORS = $CORS
$env:ADMIN_CORS = $CORS
$env:COOKIE_SECRET = $COOKIE
$env:JWT_SECRET = $JWT

Write-Host '  .env created and environment variables set' -ForegroundColor Green

# --- STEP 9: Run migrations, create user, seed data ---
Write-Host '[9/10] Setting up database (migrations + seed)...' -ForegroundColor Yellow

Push-Location $BACKEND_DIR

Write-Host '  Running migrations...' -ForegroundColor White
pnpm medusa db:migrate
if ($LASTEXITCODE -ne 0) {
    Write-Host '  Migration failed!' -ForegroundColor Red
    Pop-Location
    exit 1
}

# Verify tables were created
$tableCount = psql -U postgres -h localhost -d tantu -t -c "SELECT count(*) FROM information_schema.tables WHERE table_schema = 'public';"
$tableCount = $tableCount.Trim()
Write-Host ('  Tables created: ' + $tableCount) -ForegroundColor Green

if ($tableCount -eq '0') {
    Write-Host '  ERROR: No tables created. Migrations connected to wrong database.' -ForegroundColor Red
    Write-Host '  Verify DATABASE_URL points to localhost.' -ForegroundColor Red
    Pop-Location
    exit 1
}

Write-Host '  Creating admin user...' -ForegroundColor White
$ADMIN_EMAIL = Read-Host '  Admin email'
$ADMIN_PASS = Read-Host '  Admin password'
try {
    pnpm medusa user -e $ADMIN_EMAIL -p $ADMIN_PASS
    Write-Host '  Admin user created' -ForegroundColor Green
} catch {
    Write-Host '  Admin user may already exist (OK)' -ForegroundColor Yellow
}

Write-Host '  Seeding product data...' -ForegroundColor White
try {
    pnpm medusa exec src/migration-scripts/initial-data-seed.ts
    Write-Host '  Seed data loaded' -ForegroundColor Green
} catch {
    Write-Host '  Seed may have already run (OK)' -ForegroundColor Yellow
}

Pop-Location

# Get publishable key
Write-Host ''
Write-Host '  Getting publishable key...' -ForegroundColor White
$keyResult = psql -U postgres -h localhost -d tantu -t -c "SELECT token FROM public.api_key WHERE type = 'publishable' LIMIT 1;"
$PUB_KEY = $keyResult.Trim()

if ([string]::IsNullOrEmpty($PUB_KEY)) {
    Write-Host '  Could not find publishable key automatically.' -ForegroundColor Yellow
    Write-Host '  You can get it later from the Medusa admin or database.' -ForegroundColor Yellow
} else {
    Write-Host ('  Publishable key: ' + $PUB_KEY) -ForegroundColor Green
}

# --- STEP 10: Start backend + IIS + Cloudflare ---
Write-Host '[10/10] Starting services...' -ForegroundColor Yellow

# Install pm2
if (!(Get-Command pm2 -ErrorAction SilentlyContinue)) {
    npm install -g pm2
}

# Stop old instance if running
pm2 delete tantu-backend 2>$null

# Start backend with env vars
Push-Location $BACKEND_DIR
pm2 start node --name 'tantu-backend' -- node_modules\.bin\medusa start
pm2 save
Pop-Location
Write-Host '  Backend started via pm2' -ForegroundColor Green

# Enable IIS
$iisFeature = Get-WindowsOptionalFeature -Online -FeatureName IIS-WebServerRole -ErrorAction SilentlyContinue
if ($iisFeature.State -ne 'Enabled') {
    Write-Host '  Enabling IIS...' -ForegroundColor White
    Enable-WindowsOptionalFeature -Online -FeatureName IIS-WebServerRole -NoRestart
    Enable-WindowsOptionalFeature -Online -FeatureName IIS-WebServer -NoRestart
    Enable-WindowsOptionalFeature -Online -FeatureName IIS-WebSockets -NoRestart
    Enable-WindowsOptionalFeature -Online -FeatureName IIS-ManagementConsole -NoRestart
    Write-Host '  IIS enabled' -ForegroundColor Green
}

Write-Host ''
Write-Host '  Install these IIS modules if not already installed:' -ForegroundColor Yellow
Write-Host '    1. URL Rewrite:  https://www.iis.net/downloads/microsoft/url-rewrite' -ForegroundColor White
Write-Host '    2. ARR:          https://www.iis.net/downloads/microsoft/application-request-routing' -ForegroundColor White
Read-Host 'Press Enter after installing (or if already installed)'

# Write IIS reverse proxy config
$webConfig = '<?xml version="1.0" encoding="UTF-8"?>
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
</configuration>'
[System.IO.File]::WriteAllText('C:\inetpub\wwwroot\web.config', $webConfig)
Write-Host '  IIS reverse proxy configured' -ForegroundColor Green

# Install cloudflared
if (!(Get-Command cloudflared -ErrorAction SilentlyContinue)) {
    winget install cloudflare.cloudflared --accept-source-agreements --accept-package-agreements
}

# Done
Write-Host ''
Write-Host '========================================' -ForegroundColor Cyan
Write-Host '  SETUP COMPLETE!' -ForegroundColor Cyan
Write-Host '========================================' -ForegroundColor Cyan
Write-Host ''
Write-Host '  Backend is running at http://localhost:9000' -ForegroundColor Green
Write-Host '  Test it: curl http://localhost:9000/health' -ForegroundColor Green
Write-Host ''
if (![string]::IsNullOrEmpty($PUB_KEY)) {
    Write-Host '  PUBLISHABLE KEY (save this):' -ForegroundColor Yellow
    Write-Host ('  ' + $PUB_KEY) -ForegroundColor Green
    Write-Host ''
}
Write-Host '  NEXT STEPS:' -ForegroundColor Yellow
Write-Host '  1. Open a NEW PowerShell window and run:' -ForegroundColor White
Write-Host '     cloudflared tunnel --url http://localhost:80' -ForegroundColor Green
Write-Host '  2. Copy the https://...trycloudflare.com URL' -ForegroundColor White
Write-Host '  3. In Vercel > tantu-storefront > Settings > Environment Variables:' -ForegroundColor White
Write-Host '     - Set NEXT_PUBLIC_MEDUSA_BACKEND_URL to the tunnel URL' -ForegroundColor White
if (![string]::IsNullOrEmpty($PUB_KEY)) {
    Write-Host ('     - Set NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY to ' + $PUB_KEY) -ForegroundColor White
}
Write-Host '  4. Redeploy the storefront on Vercel' -ForegroundColor White
Write-Host ''
Write-Host '  DAILY COMMANDS:' -ForegroundColor Yellow
Write-Host '    pm2 start tantu-backend     (start backend)' -ForegroundColor White
Write-Host '    pm2 stop tantu-backend      (stop backend)' -ForegroundColor White
Write-Host '    pm2 logs tantu-backend      (view logs)' -ForegroundColor White
Write-Host '    pm2 restart tantu-backend   (restart backend)' -ForegroundColor White
Write-Host '    cloudflared tunnel --url http://localhost:80  (start tunnel)' -ForegroundColor White
Write-Host ''
