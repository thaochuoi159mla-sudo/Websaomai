@echo off
echo ================================
echo     KHOI DONG HE THONG
echo     JOB MARKETPLACE
echo ================================
echo.

echo [1/2] Dang khoi dong Backend Server...
echo.
start cmd /c "cd /d C:\Users\Admin\Downloads\job-marketplace\job-marketplace && backend.exe"

echo [2/2] Dang mo giao dien dang nhap...
echo.

timeout /t 3 /nobreak >nul

echo ✓ Backend server dang chay tren port 9090
echo ✓ Giao dien dang nhap da duoc mo
echo.

echo ================================
echo HUONG DAN SU DUNG:
echo ================================
echo 1. Giao dien dang nhap da mo tu dong
echo 2. Tai khoan demo:
echo    - Email: test@example.com
echo    - Password: testpassword
echo.
echo 3. Hoac su dung tai khoan admin:
echo    - Email: admin@jobmarket.com  
echo    - Password: password123
echo.
echo 4. Bam nut "Demo User" hoac "Admin" de tu dong dien thong tin
echo.
echo ================================

start "" "C:\Users\Admin\Downloads\job-marketplace\job-marketplace\facebook-login-demo.html"

echo He thong da khoi dong thanh cong!
echo Ban co the dong cua so nay.
pause
