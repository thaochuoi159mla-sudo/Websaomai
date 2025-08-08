@echo off
echo ========================================
echo     KHỞI ĐỘNG MYSQL DATABASE
echo ========================================
echo.

echo Kiểm tra Docker Desktop...
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker không khả dụng!
    echo Vui lòng cài đặt Docker Desktop: https://www.docker.com/products/docker-desktop
    pause
    exit /b 1
)

echo Khởi động Docker Desktop nếu chưa chạy...
docker info >nul 2>&1
if %errorlevel% neq 0 (
    echo Khởi động Docker Desktop...
    start "" "C:\Program Files\Docker\Docker\Docker Desktop.exe"
    echo Đợi Docker Desktop khởi động...
    timeout /t 30 /nobreak >nul
)

echo.
echo Dừng container MySQL cũ nếu có...
docker stop job-marketplace-mysql 2>nul
docker rm job-marketplace-mysql 2>nul

echo.
echo 🚀 Khởi động MySQL container...
docker run --name job-marketplace-mysql ^
    -e MYSQL_ROOT_PASSWORD=password123 ^
    -e MYSQL_DATABASE=job_marketplace ^
    -e MYSQL_USER=jobuser ^
    -e MYSQL_PASSWORD=jobpass123 ^
    -p 3306:3306 ^
    -d mysql:8.0

if %errorlevel% equ 0 (
    echo ✅ MySQL container đã khởi động thành công!
    echo.
    echo 📊 THÔNG TIN DATABASE:
    echo    Host: localhost:3306
    echo    Database: job_marketplace
    echo    Root Password: password123
    echo    User: jobuser
    echo    Password: jobpass123
    echo.
    echo Đợi MySQL khởi động hoàn tất...
    timeout /t 15 /nobreak >nul
    
    echo.
    echo 📋 Khởi tạo bảng và dữ liệu demo...
    docker exec -i job-marketplace-mysql mysql -uroot -ppassword123 job_marketplace < job_marketplace_init.sql
    
    if %errorlevel% equ 0 (
        echo ✅ Database đã được khởi tạo thành công!
    ) else (
        echo ⚠️  Lưu ý: Có thể cần khởi tạo database thủ công
    )
    
) else (
    echo ❌ Lỗi khởi động MySQL container!
    echo Vui lòng kiểm tra Docker Desktop
)

echo.
echo Nhấn phím bất kỳ để tiếp tục...
pause >nul
