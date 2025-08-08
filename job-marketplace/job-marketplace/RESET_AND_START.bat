@echo off
cls
echo.
echo ==========================================
echo        🔄 RESET VÀ KHỞI ĐỘNG LẠI
echo ==========================================
echo.

echo Đang dừng tất cả processes...

echo.
echo [1/3] Dừng các process Node.js...
taskkill /f /im node.exe 2>nul
echo ✅ Đã dừng Node.js processes

echo.
echo [2/3] Dừng các process Go...
taskkill /f /im go.exe 2>nul
taskkill /f /im main.exe 2>nul
echo ✅ Đã dừng Go processes

echo.
echo [3/3] Chờ ports được giải phóng...
timeout /t 3 /nobreak >nul
echo ✅ Ports đã được giải phóng

echo.
echo ==========================================
echo   🚀 KHỞI ĐỘNG LẠI HỆ THỐNG
echo ==========================================
echo.

echo Đang khởi động backend...
start "BACKEND" cmd /c "cd /d C:\Users\Admin\Downloads\job-marketplace\job-marketplace && go run main.go && pause"

echo.
echo Chờ backend khởi động (5 giây)...
timeout /t 5 /nobreak >nul

echo.
echo Đang khởi động frontend...
start "FRONTEND" cmd /c "cd /d C:\Users\Admin\Downloads\job-marketplace\job-marketplace\frontend && npm start && pause"

echo.
echo ==========================================
echo   ✅ HOÀN TẤT!
echo ==========================================
echo.
echo 📍 Frontend: http://localhost:4200
echo 📍 Backend:  http://localhost:3000
echo.
echo 🔑 Tài khoản demo: complete123
echo.

timeout /t 3 /nobreak >nul
start http://localhost:4200

pause
