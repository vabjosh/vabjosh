@echo off
title Tantu - Stopping Services
echo ============================================
echo   Stopping all Tantu services...
echo ============================================
taskkill /F /IM node.exe >nul 2>&1
echo   All services stopped.
echo ============================================
timeout /t 3 /nobreak >nul
