@echo off
title Tantu - Starting Services
echo ============================================
echo   Tantu Commerce - Local Development
echo ============================================
echo.

cd /d %~dp0

echo [1/2] Starting Backend (port 9000)...
start "Tantu Backend" cmd /k "cd /d %~dp0apps\backend && pnpm dev"

echo Waiting 30 seconds for backend to start...
timeout /t 30 /nobreak >nul

echo [2/2] Starting Storefront (port 8000)...
start "Tantu Storefront" cmd /k "cd /d %~dp0apps\storefront && pnpm dev"

echo.
echo ============================================
echo   Both services are starting!
echo.
echo   Backend:    http://localhost:9000
echo   Admin:      http://localhost:9000/app
echo   Storefront: http://localhost:8000
echo.
echo   Admin Login:
echo     Email:    admin@vabjosh.com
echo     Password: admin123456
echo ============================================
echo.
echo Opening Admin Dashboard in 15 seconds...
timeout /t 15 /nobreak >nul
start http://localhost:9000/app
start http://localhost:8000

echo.
echo Press any key to close this window...
pause >nul
