@echo off
title Backend Debug
echo Starting backend with debug output...
echo.

cd /d "c:\Users\Admin\Downloads\job-marketplace\job-marketplace"

echo Current directory: %CD%
echo.

echo Checking Go installation...
go version
echo.

echo Running go mod tidy...
go mod tidy
echo.

echo Starting server...
go run main.go

echo.
echo Backend stopped. Press any key to close...
pause > nul
