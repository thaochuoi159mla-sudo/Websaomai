@echo off
echo ========================================
echo     JOB MARKETPLACE - MYSQL SYSTEM
echo ========================================
echo.
echo Mở hệ thống đăng nhập MySQL...
echo.

start "" "C:\Program Files\Microsoft\Edge\Application\msedge.exe" "file:///C:/Users/Admin/Downloads/job-marketplace/job-marketplace/MYSQL_LOGIN_SYSTEM.html"

echo ✅ Hệ thống MySQL đã mở!
echo.
echo 🗄️  MYSQL DATABASE:
echo   Host: localhost:3306
echo   Database: job_marketplace
echo   Username: root
echo   Password: password123
echo.
echo 🔧 BACKEND API:
echo   URL: http://localhost:9090
echo   Status: Running
echo.
echo 📧 TÀI KHOẢN MYSQL DEMO:
echo   Admin:  admin@jobmarket.com / password123
echo   User1:  complete123@example.com / password123  
echo   User2:  testcomplete789@example.com / password123
echo   User3:  worker999@example.com / password123
echo.
echo Nhấn phím bất kỳ để đóng...
pause >nul
