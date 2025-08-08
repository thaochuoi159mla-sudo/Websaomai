@echo off
cls
echo.
echo ==========================================
echo      🚀 KHỞI ĐỘNG BACKEND SERVER
echo ==========================================
echo.

echo Đang chuyển đến thư mục backend...
cd "C:\Users\Admin\Downloads\job-marketplace\job-marketplace"

echo.
echo Kiểm tra Go...
go version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ ERROR: Go chưa được cài đặt!
    echo Hãy cài đặt Go từ: https://golang.org/
    pause
    exit /b
)

echo ✅ Go OK!
echo.
echo Đang khởi động backend server...
echo ==========================================
echo   📍 Backend URL: http://localhost:3000
echo   📊 Swagger API: http://localhost:3000/swagger/index.html
echo   ⏹️  Nhấn Ctrl+C để dừng
echo ==========================================
echo.

go run main.go
