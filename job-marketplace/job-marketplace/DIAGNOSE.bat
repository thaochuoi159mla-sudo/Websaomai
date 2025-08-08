@echo off
cls
echo.
echo ==========================================
echo         🩺 CHẨN ĐOÁN VÀ SỬA LỖI
echo ==========================================
echo.

echo [BƯỚC 1] Kiểm tra Go...
go version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Go: OK
    go version
) else (
    echo ❌ Go: CHƯA CÀI ĐẶT
    echo 📥 Tải từ: https://golang.org/dl/
    echo.
    goto :check_node
)

echo.
echo [BƯỚC 2] Kiểm tra backend files...
if exist "main.go" (
    echo ✅ main.go: Tìm thấy
) else (
    echo ❌ main.go: KHÔNG TÌM THẤY
    echo 📂 Đảm bảo bạn đang ở đúng thư mục
)

echo.
echo [BƯỚC 3] Test chạy backend...
echo Đang test go run main.go...
timeout /t 2 /nobreak >nul
go run main.go --help >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Backend: CÓ THỂ CHẠY
) else (
    echo ❌ Backend: LỖI COMPILE
    echo 🔧 Chạy: go mod tidy
)

:check_node
echo.
echo [BƯỚC 4] Kiểm tra Node.js...
node --version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Node.js: OK
    node --version
) else (
    echo ❌ Node.js: CHƯA CÀI ĐẶT
    echo 📥 Tải từ: https://nodejs.org/
    goto :end
)

echo.
echo [BƯỚC 5] Kiểm tra npm...
npm --version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ npm: OK
    npm --version
) else (
    echo ❌ npm: LỖI EXECUTION POLICY
    echo 🔧 Sửa bằng: Set-ExecutionPolicy RemoteSigned
)

echo.
echo [BƯỚC 6] Kiểm tra frontend...
cd frontend 2>nul
if %errorlevel% equ 0 (
    if exist "package.json" (
        echo ✅ Frontend: Thư mục OK
        if exist "node_modules" (
            echo ✅ Dependencies: Đã cài
        ) else (
            echo ❌ Dependencies: CHƯA CÀI
            echo 🔧 Chạy: npm install
        )
    ) else (
        echo ❌ package.json: KHÔNG TÌM THẤY
    )
    cd..
) else (
    echo ❌ Frontend folder: KHÔNG TÌM THẤY
)

echo.
echo [BƯỚC 7] Kiểm tra ports...
netstat -an | findstr :3000 >nul
if %errorlevel% equ 0 (
    echo ❌ Port 3000: ĐANG ĐƯỢC SỬ DỤNG
    echo 🔧 Dừng process: taskkill /f /im go.exe
) else (
    echo ✅ Port 3000: AVAILABLE
)

netstat -an | findstr :4200 >nul
if %errorlevel% equ 0 (
    echo ❌ Port 4200: ĐANG ĐƯỢC SỬ DỤNG  
    echo 🔧 Dừng process: taskkill /f /im node.exe
) else (
    echo ✅ Port 4200: AVAILABLE
)

:end
echo.
echo ==========================================
echo   📋 HƯỚNG DẪN TIẾP THEO
echo ==========================================
echo.
echo Nếu tất cả OK, chạy:
echo   .\RESET_AND_START.bat
echo.
echo Nếu có lỗi, sửa theo hướng dẫn ở trên.
echo.
pause
