@echo off
cls
echo.
echo ==========================================
echo    SIMPLE LOGIN FORM - EXACT DESIGN
echo ==========================================
echo.

REM Kiem tra backend
echo [1/2] Checking backend server...
curl -s http://localhost:9090/ping >nul 2>&1
if %errorlevel% == 0 (
    echo ✓ Backend server is running on port 9090
) else (
    echo Starting backend server...
    start "Backend Server" cmd /c "cd /d %~dp0 && go run main.go && pause"
    
    echo Waiting 5 seconds for backend to start...
    timeout /t 5 /nobreak >nul
)

echo.
echo [2/2] Opening simple login form...
start "" "%~dp0simple-login-form.html"

echo.
echo ==========================================
echo         SYSTEM READY!
echo ==========================================
echo.
echo 📱 LOGIN FORM: simple-login-form.html
echo 🔧 BACKEND API: http://localhost:9090
echo.
echo Demo Accounts:
echo - User: test@example.com / testpassword
echo - Admin: admin@jobmarket.com / password123
echo.
echo Just click the demo buttons and then "Log in"!
echo ==========================================
pause
