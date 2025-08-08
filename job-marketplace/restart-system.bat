@echo off
echo ========================================
echo   RESTARTING JOB MARKETPLACE SYSTEM
echo ========================================

echo 1. Stopping existing processes...
taskkill /f /im go.exe 2>nul
taskkill /f /im node.exe 2>nul

echo 2. Waiting 2 seconds...
timeout /t 2 /nobreak > nul

echo 3. Starting Backend Server...
start "Backend Server" cmd /c "cd /d c:\Users\Admin\Downloads\job-marketplace\job-marketplace && go run main.go"

echo 4. Waiting for backend startup...
timeout /t 3 /nobreak > nul

echo 5. Testing Backend Connection...
powershell -Command "try { $response = Invoke-RestMethod -Uri 'http://localhost:3000/ping' -TimeoutSec 5; Write-Host 'Backend Status: ONLINE' -ForegroundColor Green } catch { Write-Host 'Backend Status: OFFLINE' -ForegroundColor Red }"

echo 6. Starting Frontend Server...
start "Frontend Server" cmd /c "cd /d c:\Users\Admin\Downloads\job-marketplace\job-marketplace\frontend && npm start"

echo 7. Opening browser...
timeout /t 5 /nobreak > nul
start http://localhost:4200

echo ========================================
echo System restarted successfully!
echo Backend: http://localhost:3000
echo Frontend: http://localhost:4200
echo ========================================
pause
