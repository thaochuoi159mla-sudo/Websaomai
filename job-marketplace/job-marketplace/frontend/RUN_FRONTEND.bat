@echo off
cls
echo.
echo ==========================================
echo      🎨 KHỞI ĐỘNG FRONTEND ANGULAR
echo ==========================================
echo.

echo Đang chuyển đến thư mục frontend...
cd "C:\Users\Admin\Downloads\job-marketplace\job-marketplace\frontend"

echo.
echo Kiểm tra Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ ERROR: Node.js chưa được cài đặt!
    echo Hãy cài đặt Node.js từ: https://nodejs.org/
    pause
    exit /b
)

echo ✅ Node.js: 
node --version

echo.
echo Kiểm tra npm...
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ ERROR: npm không khả dụng!
    pause
    exit /b
)

echo ✅ npm: 
npm --version

echo.
echo Kiểm tra dependencies...
if not exist "node_modules" (
    echo 📦 Cài đặt dependencies...
    npm install
    if %errorlevel% neq 0 (
        echo ❌ ERROR: npm install failed!
        pause
        exit /b
    )
) else (
    echo ✅ Dependencies đã có sẵn!
)

echo.
echo Đang khởi động Angular development server...
echo ==========================================
echo   📍 Frontend URL: http://localhost:4200
echo   🔄 Hot reload enabled
echo   ⏹️  Nhấn Ctrl+C để dừng
echo ==========================================
echo.

npm start
