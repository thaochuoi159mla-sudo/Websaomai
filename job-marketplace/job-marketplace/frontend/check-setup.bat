@echo off
echo ==========================================
echo   JOB MARKETPLACE - SETUP CHECKER
echo ==========================================
echo.

echo [1/3] Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Node.js: 
    node --version
) else (
    echo ❌ Node.js NOT FOUND!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b
)

echo.
echo [2/3] Checking npm installation...
npm --version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ npm: 
    npm --version
) else (
    echo ❌ npm NOT FOUND!
    pause
    exit /b
)

echo.
echo [3/3] Checking current directory...
if exist "package.json" (
    echo ✅ Found package.json
    echo.
    echo ==========================================
    echo   ALL CHECKS PASSED! 
    echo ==========================================
    echo.
    echo You can now run:
    echo   npm install
    echo   npm start
    echo.
) else (
    echo ❌ package.json not found!
    echo Please navigate to the frontend directory first:
    echo   cd "C:\Users\Admin\Downloads\job-marketplace\job-marketplace\frontend"
    echo.
)

pause
