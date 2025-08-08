@echo off
echo.
echo ========================================
echo   STARTING ANGULAR FRONTEND
echo ========================================
echo.

REM Add Node.js to PATH for this session
set PATH=%PATH%;C:\Program Files\nodejs

REM Change to frontend directory
cd /d "C:\Users\Admin\Downloads\job-marketplace\job-marketplace\frontend"

REM Check if node_modules exists
if not exist node_modules (
    echo Installing dependencies...
    npm install
)

echo Starting Angular development server...
npm start

pause
