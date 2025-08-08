@echo off
cls
echo.
echo ==========================================
echo     🎯 JOB MARKETPLACE - FULL SYSTEM
echo ==========================================
echo.

echo Chào mừng đến với Job Marketplace!
echo.
echo Hệ thống sẽ khởi động:
echo   1. Backend Go Server (Port 3000)
echo   2. Frontend Angular App (Port 4200)
echo.

echo ==========================================
echo   BƯỚC 1: KHỞI ĐỘNG BACKEND
echo ==========================================
echo.

echo Đang khởi động backend trong terminal mới...
start "JOB MARKETPLACE - BACKEND" cmd /c "cd /d C:\Users\Admin\Downloads\job-marketplace\job-marketplace && RUN_BACKEND.bat"

echo ✅ Backend đang khởi động trong terminal riêng biệt
echo.
echo Chờ 3 giây để backend khởi động...
timeout /t 3 /nobreak >nul

echo ==========================================
echo   BƯỚC 2: KHỞI ĐỘNG FRONTEND  
echo ==========================================
echo.

echo Đang khởi động frontend trong terminal mới...
start "JOB MARKETPLACE - FRONTEND" cmd /c "cd /d C:\Users\Admin\Downloads\job-marketplace\job-marketplace\frontend && RUN_FRONTEND.bat"

echo ✅ Frontend đang khởi động trong terminal riêng biệt
echo.

echo ==========================================
echo   🎉 HỆ THỐNG ĐÃ KHỞI ĐỘNG!
echo ==========================================
echo.
echo 📍 Frontend: http://localhost:4200
echo 📍 Backend:  http://localhost:3000
echo 📊 API Docs: http://localhost:3000/swagger/index.html
echo.
echo 🔑 TÀI KHOẢN DEMO:
echo   - User 1: complete123
echo   - User 2: testcomplete789  
echo   - Worker: worker999
echo.
echo 💡 MẸO: Chờ 10-20 giây để cả hai server khởi động hoàn toàn
echo.

echo Mở trình duyệt tự động sau 5 giây...
timeout /t 5 /nobreak >nul

start http://localhost:4200

echo.
echo ✅ Hoàn tất! Hệ thống đã sẵn sàng sử dụng.
echo.
pause
