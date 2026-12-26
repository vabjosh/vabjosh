#Requires -RunAsAdministrator
# Tantu Backend - Windows IIS Setup Script
# Run in PowerShell as Administrator

$ErrorActionPreference = 'Stop'
$PROJECT_DIR = $env:USERPROFILE + '\tantu'
$BACKEND_DIR = $PROJECT_DIR + '\apps\backend'
$REPO_URL = 'https://github.com/vabjosh/vabjosh.git'

Write-Host ''
Write-Host '========================================' -ForegroundColor Cyan
Write-Host '  Tantu Backend - Windows Setup' -ForegroundColor Cyan
Write-Host '========================================' -ForegroundColor Cyan
Write-Host ''

# STEP 1: Check prerequisites
Write-Host '[1/10] Checking prerequisites...' -ForegroundColor Yellow

if (!(Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host '  Node.js not found. Installing...' -ForegroundColor Red
    winget install OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements
    $machinePath = [System.Environment]::GetEnvironmentVariable('Path', 'Machine')
    $userPath = [System.Environment]::GetEnvironmentVariable('Path', 'User')
    $env:Path = $machinePath + ';' + $userPath
}
Write-Host ('  Node.js: ' + (node --version)) -ForegroundColor Green

if (!(Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host '  Git not found. Installing...' -ForegroundColor Red
    winget install Git.Git --accept-source-agreements --accept-package-agreements
    $machinePath = [System.Environment]::GetEnvironmentVariable('Path', 'Machine')
    $userPath = [System.Environment]::GetEnvironmentVariable('Path', 'User')
    $env:Path = $machinePath + ';' + $userPath
}
Write-Host ('  Git: ' + (git --version)) -ForegroundColor Green

if (!(Get-Command pnpm -ErrorAction SilentlyContinue)) {
    Write-Host '  Installing pnpm...' -ForegroundColor Red
    npm install -g pnpm@9.15.0
}
Write-Host ('  pnpm: ' + (pnpm --version)) -ForegroundColor Green
Write-Host '  Prerequisites OK' -ForegroundColor Green
Write-Host ''

# STEP 2: Check PostgreSQL
Write-Host '[2/10] Checking PostgreSQL...' -ForegroundColor Yellow

$pgService = Get-Service -Name 'postgresql*' -ErrorAction SilentlyContinue
if (!$pgService) {
    Write-Host '  PostgreSQL not detected.' -ForegroundColor Red
    Write-Host '  Install from https://www.postgresql.org/download/windows/' -ForegroundColor White
    Write-Host '  Then re-run this script.' -ForegroundColor White
    Read-Host 'Press Enter after installing PostgreSQL'
    $pgService = Get-Service -Name 'postgresql*' -ErrorAction SilentlyContinue
    if (!$pgService) {
        Write-Host '  PostgreSQL still not found. Exiting.' -ForegroundColor Red
        exit 1
    }
}
Write-Host '  PostgreSQL service found' -ForegroundColor Green
Write-Host ''

# STEP 3: Database setup
Write-Host '[3/10] Database setup...' -ForegroundColor Yellow

$DB_PASSWORD = Read-Host '  Enter your PostgreSQL postgres user password'
if ([string]::IsNullOrEmpty($DB_PASSWORD)) {
    Write-Host '  Password cannot be empty. Exiting.' -ForegroundColor Red
    exit 1
}

# Find psql
if (!(Get-Command psql -ErrorAction SilentlyContinue)) {
    $pgDirs = Get-ChildItem 'C:\Program Files\PostgreSQL' -ErrorAction SilentlyContinue
    if ($pgDirs) {
        $latestPg = $pgDirs | Sort-Object Name -Descending | Select-Object -First 1
        $pgBin = $latestPg.FullName + '\bin'
        $env:Path += ';' + $pgBin
    }
}

# Create database
$env:PGPASSWORD = $DB_PASSWORD
try {
    psql -U postgres -h localhost -c 'CREATE DATABASE tantu;' 2>$null
    Write-Host '  Database tantu created' -ForegroundColor Green
} catch {
    Write-Host '  Database tantu may already exist (OK)' -ForegroundColor Yellow
}
Remove-Item Env:\PGPASSWORD -ErrorAction SilentlyContinue
Write-Host ''

# STEP 4: Clone repository
Write-Host '[4/10] Cloning repository...' -ForegroundColor Yellow

if (Test-Path $PROJECT_DIR) {
    Write-Host '  Project directory exists, pulling latest...' -ForegroundColor White
    Push-Location $PROJECT_DIR
    git pull origin main
    Pop-Location
} else {
    git clone $REPO_URL $PROJECT_DIR
}
Write-Host '  Repository ready' -ForegroundColor Green
Write-Host ''

# STEP 5: Install dependencies
Write-Host '[5/10] Installing dependencies...' -ForegroundColor Yellow

Push-Location $PROJECT_DIR
pnpm install
Pop-Location
Write-Host '  Dependencies installed' -ForegroundColor Green
Write-Host ''

# STEP 6: Create .env file
Write-Host '[6/10] Creating environment file...' -ForegroundColor Yellow

$chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
$COOKIE_SECRET = -join (1..32 | ForEach-Object { $chars[(Get-Random -Maximum $chars.Length)] })
$JWT_SECRET = -join (1..32 | ForEach-Object { $chars[(Get-Random -Maximum $chars.Length)] })

$STOREFRONT_URL = Read-Host '  Enter your Vercel storefront URL (or press Enter for http://localhost:8000)'
if ([string]::IsNullOrEmpty($STOREFRONT_URL)) {
    $STOREFRONT_URL = 'http://localhost:8000'
}

$corsValue = $STOREFRONT_URL + ',http://localhost:8000'
$dbUrl = 'postgresql://postgres:' + $DB_PASSWORD + '@localhost:5432/tantu'

$envLines = @(
    'DATABASE_URL=' + $dbUrl,
    'MEDUSA_BACKEND_URL=http://localhost:9000',
    'MEDUSA_ADMIN_ONBOARDING_TYPE=nextjs',
    'DISABLE_MEDUSA_ADMIN=true',
    'STORE_CORS=' + $corsValue,
    'AUTH_CORS=' + $corsValue,
    'ADMIN_CORS=' + $corsValue,
    'COOKIE_SECRET=' + $COOKIE_SECRET,
    'JWT_SECRET=' + $JWT_SECRET
)

$envPath = $BACKEND_DIR + '\.env'
$envLines -join "`n" | Out-File -FilePath $envPath -Encoding ASCII -NoNewline
Write-Host ('  .env created at ' + $envPath) -ForegroundColor Green
Write-Host ''

# STEP 7: Run migrations and seed
Write-Host '[7/10] Running database migrations...' -ForegroundColor Yellow

Push-Location $BACKEND_DIR
pnpm medusa db:migrate
Write-Host '  Migrations complete' -ForegroundColor Green

Write-Host '  Creating admin user...' -ForegroundColor White
$ADMIN_EMAIL = Read-Host '  Enter admin email'
$ADMIN_PASS = Read-Host '  Enter admin password'
pnpm medusa user -e $ADMIN_EMAIL -p $ADMIN_PASS

Write-Host '  Seeding initial data...' -ForegroundColor White
pnpm medusa exec src/migration-scripts/initial-data-seed.ts
Pop-Location

Write-Host '  Database seeded' -ForegroundColor Green
Write-Host ''

# STEP 8: Enable IIS
Write-Host '[8/10] Configuring IIS...' -ForegroundColor Yellow

$iisFeature = Get-WindowsOptionalFeature -Online -FeatureName IIS-WebServerRole -ErrorAction SilentlyContinue
if ($iisFeature.State -ne 'Enabled') {
    Write-Host '  Enabling IIS...' -ForegroundColor White
    Enable-WindowsOptionalFeature -Online -FeatureName IIS-WebServerRole -NoRestart
    Enable-WindowsOptionalFeature -Online -FeatureName IIS-WebServer -NoRestart
    Enable-WindowsOptionalFeature -Online -FeatureName IIS-WebSockets -NoRestart
    Enable-WindowsOptionalFeature -Online -FeatureName IIS-ManagementConsole -NoRestart
}
Write-Host '  IIS enabled' -ForegroundColor Green

Write-Host ''
Write-Host '  ** Manual step required **' -ForegroundColor Red
Write-Host '  Install these two IIS modules:' -ForegroundColor White
Write-Host '    1. URL Rewrite:  https://www.iis.net/downloads/microsoft/url-rewrite' -ForegroundColor White
Write-Host '    2. ARR:          https://www.iis.net/downloads/microsoft/application-request-routing' -ForegroundColor White
Write-Host ''
Read-Host 'Press Enter after installing both modules'

# Configure reverse proxy
$webConfigContent = @'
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
'@

$webConfigPath = 'C:\inetpub\wwwroot\web.config'
$webConfigContent | Out-File -FilePath $webConfigPath -Encoding UTF8
Write-Host '  IIS reverse proxy configured' -ForegroundColor Green
Write-Host ''

# STEP 9: Install pm2 and start backend
Write-Host '[9/10] Setting up backend service...' -ForegroundColor Yellow

npm install -g pm2

Push-Location $BACKEND_DIR
$medusaBin = $BACKEND_DIR + '\node_modules\.bin\medusa'
pm2 start $medusaBin --name 'tantu-backend' -- start
pm2 save
Pop-Location

Write-Host '  Backend running via pm2' -ForegroundColor Green
Write-Host ''

# STEP 10: Install Cloudflare Tunnel
Write-Host '[10/10] Setting up Cloudflare Tunnel...' -ForegroundColor Yellow

if (!(Get-Command cloudflared -ErrorAction SilentlyContinue)) {
    Write-Host '  Installing cloudflared...' -ForegroundColor White
    winget install cloudflare.cloudflared --accept-source-agreements --accept-package-agreements
}

Write-Host ''
Write-Host '========================================' -ForegroundColor Cyan
Write-Host '  SETUP COMPLETE!' -ForegroundColor Cyan
Write-Host '========================================' -ForegroundColor Cyan
Write-Host ''
Write-Host '  To start the tunnel, open a NEW PowerShell and run:' -ForegroundColor White
Write-Host '    cloudflared tunnel --url http://localhost:80' -ForegroundColor Green
Write-Host ''
Write-Host '  Copy the https://...trycloudflare.com URL and:' -ForegroundColor White
Write-Host '    1. Go to Vercel > tantu-storefront > Settings > Env Vars' -ForegroundColor White
Write-Host '    2. Set NEXT_PUBLIC_MEDUSA_BACKEND_URL to that URL' -ForegroundColor White
Write-Host '    3. Redeploy the storefront' -ForegroundColor White
Write-Host ''
Write-Host '  Daily commands:' -ForegroundColor Yellow
Write-Host '    Start backend:   pm2 start tantu-backend' -ForegroundColor White
Write-Host '    Stop backend:    pm2 stop tantu-backend' -ForegroundColor White
Write-Host '    View logs:       pm2 logs tantu-backend' -ForegroundColor White
Write-Host '    Start tunnel:    cloudflared tunnel --url http://localhost:80' -ForegroundColor White
Write-Host ''
Write-Host '  Get publishable key:' -ForegroundColor Yellow
Write-Host '    $env:PGPASSWORD = "YOUR_PG_PASSWORD"' -ForegroundColor White
Write-Host '    psql -U postgres -h localhost -d tantu -c "SELECT token FROM api_key WHERE type = ''publishable'';"' -ForegroundColor White
Write-Host ''
