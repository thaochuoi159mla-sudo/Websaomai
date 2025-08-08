# PowerShell script to start the job marketplace system

Write-Host "=== Starting Job Marketplace System ===" -ForegroundColor Green

# Start Backend
Write-Host "1. Starting Backend Server..." -ForegroundColor Yellow
Set-Location "job-marketplace"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "go run main.go" -WindowStyle Normal

# Wait a moment for backend to start
Start-Sleep -Seconds 3

# Start Frontend
Write-Host "2. Starting Frontend Server..." -ForegroundColor Yellow
Set-Location "frontend"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm start" -WindowStyle Normal

Write-Host "3. System started successfully!" -ForegroundColor Green
Write-Host "Backend: http://localhost:3000" -ForegroundColor Cyan
Write-Host "Frontend: http://localhost:4200" -ForegroundColor Cyan
Write-Host "Press any key to continue..." -ForegroundColor White
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
