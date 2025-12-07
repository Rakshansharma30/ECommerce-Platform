Write-Host "Starting Frontend Development Server..." -ForegroundColor Green
Write-Host ""

Set-Location frontend

Write-Host "Installing dependencies if needed..." -ForegroundColor Yellow
npm install

Write-Host ""
Write-Host "Starting React development server..." -ForegroundColor Yellow
Write-Host "Frontend will be available at: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""

npm start

