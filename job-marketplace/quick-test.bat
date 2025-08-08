@echo off
title Quick System Test
echo ===================================
echo   QUICK JOB MARKETPLACE TEST
echo ===================================

echo.
echo 1. Testing if backend is running...
echo.

REM Test backend with timeout
powershell -Command "try { $response = Invoke-RestMethod -Uri 'http://localhost:3000/ping' -TimeoutSec 3; Write-Host 'Backend Status: ONLINE' -ForegroundColor Green; Write-Host 'Response: ' $response.message } catch { Write-Host 'Backend Status: OFFLINE - Starting backend...' -ForegroundColor Red; Start-Process powershell -ArgumentList '-NoExit', '-Command', 'cd c:\Users\Admin\Downloads\job-marketplace\job-marketplace; go run main.go' -WindowStyle Normal }"

echo.
echo 2. Waiting for backend to start...
timeout /t 5 /nobreak > nul

echo.
echo 3. Testing login API directly...
echo.

powershell -Command "try { $body = @{ email = 'complete123@example.com'; password = 'password123' } | ConvertTo-Json; $response = Invoke-RestMethod -Uri 'http://localhost:3000/auth/email-login' -Method POST -Body $body -ContentType 'application/json' -TimeoutSec 5; Write-Host 'Login API Status: SUCCESS' -ForegroundColor Green; Write-Host 'User:' $response.user.name } catch { Write-Host 'Login API Status: FAILED' -ForegroundColor Red; Write-Host 'Error:' $_.Exception.Message }"

echo.
echo 4. Opening frontend...
start http://localhost:4200

echo.
echo ===================================
echo Test completed! Check results above.
echo ===================================
pause
