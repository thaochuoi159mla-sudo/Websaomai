@echo off
cls
echo.
echo ==========================================
echo    JOB MARKETPLACE - FACEBOOK LOGIN
echo ==========================================
echo.
echo Dang khoi dong he thong...
echo.

REM Khoi dong backend
echo [1/2] Khoi dong Backend Server...
start "Backend Server" cmd /c "cd /d %~dp0 && backend.exe && pause"

REM Doi 3 giay de backend khoi dong
timeout /t 3 /nobreak >nul

REM Mo giao dien
echo [2/2] Mo giao dien dang nhap...
start "" "%~dp0facebook-login-demo.html"

echo.
echo ==========================================
echo HE THONG DA KHOI DONG THANH CONG!
echo ==========================================
echo.
echo Backend API: http://localhost:9090
echo Giao dien: facebook-login-demo.html
echo.
echo TAI KHOAN DEMO:
echo - User: test@example.com / testpassword  
echo - Admin: admin@jobmarket.com / password123
echo.
echo Ban co the dong cua so nay.
echo ==========================================
pause
