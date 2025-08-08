@echo off
echo ========================================
echo   JOB MARKETPLACE - FULL SYSTEM START
echo          (WITH MYSQL DATABASE)
echo ========================================
echo.

echo 🔄 BƯỚC 1: KHỞI ĐỘNG MYSQL DATABASE
echo ========================================
call START_MYSQL.bat

echo.
echo 🔄 BƯỚC 2: BUILD GO BACKEND
echo ========================================
echo Building backend...
go build -o backend-mysql.exe main.go

if %errorlevel% neq 0 (
    echo ❌ Lỗi build backend!
    pause
    exit /b 1
)

echo ✅ Backend đã build thành công!

echo.
echo 🔄 BƯỚC 3: KHỞI ĐỘNG BACKEND SERVER
echo ========================================
echo Starting backend server on port 9090...
start "Backend Server" cmd /k "echo Backend Server Starting... && .\backend-mysql.exe"

echo Đợi backend khởi động...
timeout /t 5 /nobreak >nul

echo.
echo 🔄 BƯỚC 4: MỞ LOGIN INTERFACE
echo ========================================
start "" "C:\Program Files\Microsoft\Edge\Application\msedge.exe" "file:///C:/Users/Admin/Downloads/job-marketplace/job-marketplace/INSTANT_WORKING_LOGIN.html"

echo.
echo ✅ HỆ THỐNG ĐÃ KHỞI ĐỘNG HOÀN TẤT!
echo ========================================
echo.
echo 🌐 FRONTEND: Browser sẽ mở login page
echo 🔧 BACKEND:  http://localhost:9090
echo 🗄️  DATABASE: MySQL (localhost:3306)
echo.
echo 📊 THÔNG TIN MYSQL:
echo    Host: localhost:3306
echo    Database: job_marketplace  
echo    Username: root
echo    Password: password123
echo.
echo 🔑 TÀI KHOẢN DEMO:
echo    📱 User:    84348782343 / user123
echo    👑 Admin:   84987654321 / admin123
echo    💼 Manager: 84123456789 / manager123
echo.
echo 📋 API ENDPOINTS:
echo    GET  /api/users     - Danh sách users
echo    POST /api/auth     - Đăng nhập
echo    GET  /api/jobs     - Danh sách jobs  
echo    GET  /ping         - Health check
echo.
echo Nhấn phím bất kỳ để đóng...
pause >nul
