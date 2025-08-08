@echo off
cls
echo.
echo ==========================================
echo      🔍 KIỂM TRA HỆ THỐNG
echo ==========================================
echo.

echo [1/4] Kiểm tra Go...
go version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Go: 
    go version
) else (
    echo ❌ Go: CHƯA CÀI ĐẶT
)

echo.
echo [2/4] Kiểm tra Node.js...
node --version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Node.js: 
    node --version
) else (
    echo ❌ Node.js: CHƯA CÀI ĐẶT
)

echo.
echo [3/4] Kiểm tra npm...
npm --version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ npm: 
    npm --version
) else (
    echo ❌ npm: CHƯA CÀI ĐẶT
)

echo.
echo [4/4] Kiểm tra thư mục dự án...
if exist "C:\Users\Admin\Downloads\job-marketplace\job-marketplace\main.go" (
    echo ✅ Backend files: OK
) else (
    echo ❌ Backend files: KHÔNG TÌM THẤY
)

if exist "C:\Users\Admin\Downloads\job-marketplace\job-marketplace\frontend\package.json" (
    echo ✅ Frontend files: OK
) else (
    echo ❌ Frontend files: KHÔNG TÌM THẤY
)

echo.
echo ==========================================
echo   KẾT QUẢ KIỂM TRA
echo ==========================================
echo.

pause
