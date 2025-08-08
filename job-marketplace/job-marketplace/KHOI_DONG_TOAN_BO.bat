@echo off
cls
echo.
echo =====================================================
echo          JOB MARKETPLACE - FACEBOOK LOGIN
echo                KHOI DONG LAI TOAN BO HE THONG
echo =====================================================
echo.

REM Kiem tra backend dang chay
echo [BUOC 1] Kiem tra backend server...
curl -s http://localhost:9090/ping >nul 2>&1
if %errorlevel% == 0 (
    echo ✓ Backend server da dang chay tren port 9090
) else (
    echo ✗ Backend server chua chay, dang khoi dong...
    echo.
    echo Khoi dong backend server...
    start "Backend Server" cmd /c "cd /d %~dp0 && go run main.go && pause"
    
    echo Doi 5 giay de backend khoi dong...
    timeout /t 5 /nobreak >nul
    
    REM Kiem tra lai
    curl -s http://localhost:9090/ping >nul 2>&1
    if %errorlevel% == 0 (
        echo ✓ Backend server da khoi dong thanh cong!
    ) else (
        echo ✗ Khong the khoi dong backend server!
        echo Vui long kiem tra lai hoac chay thu cong bang lenh: go run main.go
        pause
        exit /b 1
    )
)

echo.
echo [BUOC 2] Mo giao dien dang nhap Facebook-style...
start "" "%~dp0facebook-login-demo.html"

echo.
echo [BUOC 3] Mo Swagger API Documentation...
start "" "http://localhost:9090/swagger/index.html"

echo.
echo =====================================================
echo              HE THONG DA KHOI DONG XONG!
echo =====================================================
echo.
echo 📱 GIAO DIEN DANG NHAP: facebook-login-demo.html
echo 🔧 BACKEND API: http://localhost:9090
echo 📚 API DOCS: http://localhost:9090/swagger/index.html
echo 🩺 HEALTH CHECK: http://localhost:9090/ping
echo.
echo =====================================================
echo                TAI KHOAN DEMO
echo =====================================================
echo 👤 USER THUONG:
echo    Email: test@example.com
echo    Password: testpassword
echo.
echo 👨‍💼 ADMIN:
echo    Email: admin@jobmarket.com  
echo    Password: password123
echo.
echo =====================================================
echo              HUONG DAN SU DUNG
echo =====================================================
echo 1. Giao dien dang nhap da mo tu dong
echo 2. Click vao nut "User Demo" hoac "Admin Demo" 
echo 3. Click "Log in" de dang nhap
echo 4. Neu gap loi, kiem tra Swagger documentation
echo 5. Co the dang ky tai khoan moi qua API
echo.
echo =====================================================
echo Ban co the dong cua so nay. He thong da san sang!
echo =====================================================
pause
