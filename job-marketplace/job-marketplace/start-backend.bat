@echo off
echo.
echo ==========================================
echo      KHỞI ĐỘNG BACKEND JOB MARKETPLACE
echo ==========================================
echo.

cd "C:\Users\Admin\Downloads\job-marketplace\job-marketplace"

echo [1/2] Checking Go installation...
go version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ ERROR: Go not found!
    pause
    exit /b
)

echo ✅ Go found!
echo.

echo [2/2] Starting backend server...
echo ==========================================
echo   🚀 Backend will run on: http://localhost:3000
echo   📊 Swagger docs at: http://localhost:3000/swagger/index.html
echo   ⏹️  Press Ctrl+C to stop
echo ==========================================
echo.

go run main.go
