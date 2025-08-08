@echo off
cls
echo.
echo ==========================================
echo      🧪 TEST HOÀN CHỈNH HỆ THỐNG
echo ==========================================
echo.

echo [1/6] Test Backend Health...
curl -s http://localhost:3000/ping >nul
if %errorlevel% equ 0 (
    echo ✅ Backend Health: OK
) else (
    echo ❌ Backend Health: FAILED
)

echo.
echo [2/6] Test Backend Swagger...
curl -s http://localhost:3000/swagger/index.html >nul
if %errorlevel% equ 0 (
    echo ✅ Swagger API: OK
) else (
    echo ❌ Swagger API: FAILED
)

echo.
echo [3/6] Test Frontend...
curl -s http://localhost:4200 >nul
if %errorlevel% equ 0 (
    echo ✅ Frontend: OK
) else (
    echo ❌ Frontend: FAILED
)

echo.
echo [4/6] Test Backend APIs...
curl -s -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d "{\"firebase_uid\":\"test123\"}" >nul
if %errorlevel% equ 0 (
    echo ✅ Auth API: OK
) else (
    echo ❌ Auth API: FAILED
)

echo.
echo [5/6] Kiểm tra Ports...
netstat -an | findstr ":3000.*LISTENING" >nul
if %errorlevel% equ 0 (
    echo ✅ Port 3000: LISTENING
) else (
    echo ❌ Port 3000: NOT LISTENING
)

netstat -an | findstr ":4200.*LISTENING" >nul
if %errorlevel% equ 0 (
    echo ✅ Port 4200: LISTENING
) else (
    echo ❌ Port 4200: NOT LISTENING
)

echo.
echo [6/6] Mở các URLs test...
start http://localhost:3000/swagger/index.html
timeout /t 2 /nobreak >nul
start http://localhost:4200

echo.
echo ==========================================
echo   🎉 TEST HOÀN TẤT!
echo ==========================================
echo.
echo 📋 CHECKLIST TEST:
echo   □ Đăng nhập với: complete123
echo   □ Tạo job mới
echo   □ Accept job
echo   □ Complete job  
echo   □ Kiểm tra wallet
echo   □ Test tất cả tính năng
echo.
echo 🔑 TÀI KHOẢN TEST:
echo   - User 1: complete123
echo   - User 2: testcomplete789
echo   - Worker: worker999
echo.
pause
