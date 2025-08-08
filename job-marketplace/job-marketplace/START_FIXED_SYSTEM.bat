@echo off
cls
echo.
echo ==========================================
echo    KHỞI ĐỘNG HỆ THỐNG - ĐÃ SỬA LỖI
echo ==========================================
echo.

echo [1/3] Kiểm tra backend server...
curl -s http://localhost:9090/ping >nul 2>&1
if %errorlevel% == 0 (
    echo ✓ Backend server đang chạy trên port 9090
) else (
    echo Đang khởi động backend server...
    start "Backend Server" cmd /c "cd /d %~dp0 && go run main.go && pause"
    
    echo Đợi 5 giây để backend khởi động...
    timeout /t 5 /nobreak >nul
    
    curl -s http://localhost:9090/ping >nul 2>&1
    if %errorlevel% == 0 (
        echo ✓ Backend đã khởi động thành công!
    ) else (
        echo ✗ Không thể khởi động backend. Kiểm tra lại.
        pause
        exit /b 1
    )
)

echo.
echo [2/3] Mở giao diện đăng nhập đã sửa lỗi...
start "" "%~dp0login-fixed.html"

echo.
echo [3/3] Mở Swagger API Documentation...
start "" "http://localhost:9090/swagger/index.html"

echo.
echo ==========================================
echo           HỆ THỐNG ĐÃ SẴN SÀNG!
echo ==========================================
echo.
echo 📱 GIAO DIỆN: login-fixed.html (đã sửa lỗi 404)
echo 🔧 BACKEND: http://localhost:9090
echo 📚 API DOCS: http://localhost:9090/swagger/index.html
echo.
echo TÀI KHOẢN DEMO:
echo - User: test@example.com / testpassword
echo - Admin: admin@jobmarket.com / password123
echo.
echo Hướng dẫn:
echo 1. Click nút "User Demo" hoặc "Admin Demo"
echo 2. Click "Log in"
echo 3. Nếu tài khoản chưa tồn tại, hệ thống sẽ tự động tạo
echo.
echo ==========================================
echo Lỗi 404 đã được khắc phục!
echo ==========================================
pause
