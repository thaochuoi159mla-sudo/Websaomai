@echo off
echo ========================================
echo     JOB MARKETPLACE - FACEBOOK LOGIN
echo ========================================
echo.
echo 🚀 Starting Backend Server...
echo.

cd /d "c:\Users\Admin\Downloads\job-marketplace\job-marketplace"

echo � Starting Go Backend Server on port 9090...
start "Backend Server" cmd /k "echo Backend Server Started && go run main.go"

echo.
echo ⏳ Waiting for backend to initialize...
timeout /t 3 /nobreak >nul

echo.
echo 🌐 Opening Facebook-Style Login Demo...
start "" "facebook-login-demo.html"

echo.
echo ========================================
echo         SYSTEM IS NOW RUNNING
echo ========================================
echo.
echo 📍 Backend API: http://localhost:9090
echo 📍 Swagger Docs: http://localhost:9090/swagger/index.html
echo 📍 Facebook Login Demo: facebook-login-demo.html (opened)
echo.
echo 🎯 Demo Credentials:
echo    📱 User Demo: test@example.com / testpassword
echo    👨‍💼 Admin Demo: admin@jobmarket.com / password123
echo.
echo 💡 The Facebook-style login form is now operational!
echo    ✅ Backend running on port 9090
echo    ✅ Facebook-style UI design
echo    ✅ Working authentication
echo    ✅ Demo accounts ready
echo.
echo Press any key to view server logs...
pause
