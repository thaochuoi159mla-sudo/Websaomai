@echo off
title Job Marketplace - Complete System Startup

echo =============================================
echo    JOB MARKETPLACE SYSTEM STARTUP
echo =============================================
echo.

echo 1. Starting MySQL Database...
echo.
docker stop job-marketplace-mysql 2>nul
docker rm job-marketplace-mysql 2>nul
docker run --name job-marketplace-mysql -e MYSQL_ROOT_PASSWORD=my-secret-pw -e MYSQL_DATABASE=job_marketplace -p 3306:3306 -d mysql:8.0

echo.
echo Waiting for MySQL to start...
timeout /t 15 /nobreak

echo.
echo 2. Starting Go Backend API...
echo.
cd /d "C:\Users\Admin\Downloads\job-marketplace\job-marketplace"
start "Go Backend" cmd /k "echo Starting Go Backend... && go run main.go"

echo.
echo Waiting for backend to start...
timeout /t 5 /nobreak

echo.
echo 3. Testing Backend API...
curl http://localhost:9090/ping

echo.
echo 4. Opening System Overview...
start "" "SYSTEM_OVERVIEW.html"

echo.
echo =============================================
echo      SYSTEM STATUS
echo =============================================
echo.
echo MySQL Database: RUNNING on port 3306
echo Go Backend API: RUNNING on port 9090  
echo System Overview: OPENED in browser
echo.
echo Demo Accounts (MySQL):
echo - Admin: admin@jobmarket.com / password123
echo - User: complete123@example.com / password123
echo.
echo For Angular frontend, manually run:
echo   cd frontend
echo   npm start
echo.
echo Press any key to continue...
pause >nul
