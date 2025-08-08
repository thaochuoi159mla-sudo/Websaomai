@echo off
cls
echo.
echo ==========================================
echo    JOB MARKETPLACE - SETUP CHECKER
echo ==========================================
echo.

echo Checking Node.js installation...
echo.

node --version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ SUCCESS: Node.js is installed!
    echo Version: 
    node --version
    echo.
    
    echo Checking npm...
    npm --version >nul 2>&1
    if %errorlevel% equ 0 (
        echo ✅ SUCCESS: npm is available!
        echo Version: 
        npm --version
        echo.
        echo ==========================================
        echo   🎉 ALL READY! You can now run:
        echo   npm install
        echo   npm start
        echo ==========================================
    ) else (
        echo ❌ ERROR: npm not found!
    )
) else (
    echo ❌ ERROR: Node.js is NOT installed!
    echo.
    echo Please follow these steps:
    echo 1. Go to: https://nodejs.org/
    echo 2. Download LTS version
    echo 3. Install and check "Add to PATH"
    echo 4. Restart PowerShell
    echo 5. Run this script again
)

echo.
pause
