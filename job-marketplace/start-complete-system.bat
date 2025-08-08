@echo off
title Job Marketplace System Starter

echo ========================================
echo   STARTING JOB MARKETPLACE SYSTEM
echo ========================================

echo.
echo 1. Starting Backend Server...
echo.

REM Start backend in new window
start "Backend Server" cmd /c "cd /d c:\Users\Admin\Downloads\job-marketplace\job-marketplace && go run main.go && pause"

echo Waiting for backend to start...
timeout /t 5 /nobreak > nul

echo.
echo 2. Testing Backend Connection...
echo.

REM Test backend connection
powershell -Command "try { $response = Invoke-RestMethod -Uri 'http://localhost:3000/ping' -TimeoutSec 5; Write-Host 'Backend Status: ONLINE' -ForegroundColor Green; Write-Host 'Response:' $response.message -ForegroundColor Cyan } catch { Write-Host 'Backend Status: OFFLINE' -ForegroundColor Red; Write-Host 'Error:' $_.Exception.Message -ForegroundColor Yellow }"

echo.
echo 3. Starting Frontend Server...
echo.

REM Start frontend in new window
start "Frontend Server" cmd /c "cd /d c:\Users\Admin\Downloads\job-marketplace\frontend && npm start"

echo.
echo 4. System Information:
echo ========================================
echo Backend URL: http://localhost:3000
echo Frontend URL: http://localhost:4200
echo Swagger Docs: http://localhost:3000/swagger/index.html
echo ========================================
echo.
echo Press any key to open browser windows...
pause > nul

REM Open browser windows
start http://localhost:4200
start http://localhost:3000/swagger/index.html

echo.
echo System started successfully!
echo Check the opened browser windows.
echo.
pause
