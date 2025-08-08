@echo off
echo ========================================
echo      KHỞI ĐỘNG DOCKER DESKTOP
echo ========================================
echo.

echo Kiểm tra Docker Desktop...

docker info >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Docker Desktop đã sẵn sàng!
    goto :mysql_setup
)

echo 🔄 Khởi động Docker Desktop...
start "" "C:\Program Files\Docker\Docker\Docker Desktop.exe"

echo Đợi Docker Desktop khởi động (có thể mất 30-60 giây)...

:wait_docker
timeout /t 5 /nobreak >nul
docker info >nul 2>&1
if %errorlevel% neq 0 (
    echo   - Vẫn đang đợi Docker Desktop...
    goto :wait_docker
)

echo ✅ Docker Desktop đã sẵn sàng!

:mysql_setup
echo.
echo 🔄 Dừng container MySQL cũ nếu có...
docker stop job-marketplace-mysql 2>nul
docker rm job-marketplace-mysql 2>nul

echo.
echo 🚀 Khởi động MySQL container...
docker run --name job-marketplace-mysql -e MYSQL_ROOT_PASSWORD=password123 -e MYSQL_DATABASE=job_marketplace -p 3306:3306 -d mysql:8.0

if %errorlevel% equ 0 (
    echo ✅ MySQL container đã khởi động!
    echo.
    echo 📊 THÔNG TIN DATABASE:
    echo    Host: localhost:3306
    echo    Database: job_marketplace
    echo    Username: root
    echo    Password: password123
    echo.
    echo Đợi MySQL khởi động hoàn tất...
    timeout /t 20 /nobreak >nul
    
    echo Khởi tạo database schema...
    docker exec -i job-marketplace-mysql mysql -uroot -ppassword123 job_marketplace < job_marketplace_init.sql 2>nul
    
    echo ✅ MySQL Database đã sẵn sàng!
) else (
    echo ❌ Lỗi khởi động MySQL container!
)

echo.
echo Nhấn phím bất kỳ để tiếp tục...
pause >nul
