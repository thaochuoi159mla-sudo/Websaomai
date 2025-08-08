@echo off
echo ========================================
echo   JOB MARKETPLACE - COMPLETE SYSTEM
echo        (MYSQL + ANGULAR + GO)
echo ========================================
echo.

echo 🔄 BƯỚC 1: KIỂM TRA MYSQL DATABASE
echo ========================================
docker ps | findstr job-marketplace-mysql >nul
if %errorlevel% neq 0 (
    echo ⚠️  MySQL container chưa chạy. Khởi động...
    call SETUP_DOCKER_MYSQL.bat
) else (
    echo ✅ MySQL container đã sẵn sàng!
)

echo.
echo 🔄 BƯỚC 2: KHỞI ĐỘNG GO BACKEND
echo ========================================
echo Kiểm tra backend process...
netstat -an | findstr :9090 >nul
if %errorlevel% neq 0 (
    echo Khởi động backend server...
    start "Backend MySQL Server" cmd /k "echo Backend Server Starting... && C:\Users\Admin\Downloads\job-marketplace\job-marketplace\backend-mysql.exe"
    timeout /t 5 /nobreak >nul
) else (
    echo ✅ Backend đã chạy trên port 9090!
)

echo.
echo 🔄 BƯỚC 3: KHỞI ĐỘNG ANGULAR FRONTEND  
echo ========================================
cd frontend
echo Khởi động Angular development server...
start "Angular Frontend" cmd /k "echo Angular Dev Server Starting... && npm start"

echo.
echo 🔄 BƯỚC 4: MỞ LOGIN INTERFACE
echo ========================================
timeout /t 3 /nobreak >nul
start "" "C:\Program Files\Microsoft\Edge\Application\msedge.exe" "file:///C:/Users/Admin/Downloads/job-marketplace/job-marketplace/MYSQL_LOGIN_SYSTEM.html"

echo.
echo ✅ HỆ THỐNG ĐÃ KHỞI ĐỘNG HOÀN TẤT!
echo ========================================
echo.
echo 🌐 SERVICES RUNNING:
echo    🗄️  MySQL Database: localhost:3306
echo    🔧 Go Backend API:  http://localhost:9090
echo    ⚡ Angular Frontend: http://localhost:4200
echo    🔐 Login Interface: Browser opened
echo.
echo 📧 MYSQL DEMO ACCOUNTS:
echo    Admin:  admin@jobmarket.com / password123
echo    User1:  complete123@example.com / password123
echo    User2:  testcomplete789@example.com / password123
echo    User3:  worker999@example.com / password123
echo.
echo 🔗 IMPORTANT URLS:
echo    📱 Login:      MYSQL_LOGIN_SYSTEM.html
echo    💻 Frontend:   http://localhost:4200
echo    🔧 Backend:    http://localhost:9090
echo    📊 Admin API:  http://localhost:9090/admin/stats
echo    📋 Swagger:    http://localhost:9090/swagger/index.html
echo.
echo 💡 USAGE TIPS:
echo    1. Use demo accounts for testing
echo    2. Login redirects to Angular frontend
echo    3. Admin accounts have special permissions
echo    4. Backend supports full CRUD operations
echo.
echo Nhấn phím bất kỳ để đóng...
pause >nul
