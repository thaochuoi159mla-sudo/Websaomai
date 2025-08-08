@echo off
echo.
echo ==========================================
echo     CHẠY JOB MARKETPLACE FRONTEND
echo ==========================================
echo.

echo [1/3] Kiểm tra Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ ERROR: Node.js chưa được cài đặt!
    echo Hãy cài đặt Node.js trước: https://nodejs.org/
    pause
    exit /b
)

echo ✅ Node.js: 
node --version

echo.
echo [2/3] Cài đặt dependencies...
npm install
if %errorlevel% neq 0 (
    echo ❌ ERROR: npm install failed!
    pause
    exit /b
)

echo.
echo [3/3] Khởi động frontend...
echo ==========================================
echo   🚀 Starting Angular Development Server
echo   📱 URL: http://localhost:4200
echo   ⏹️  Nhấn Ctrl+C để dừng
echo ==========================================
echo.

npm start
