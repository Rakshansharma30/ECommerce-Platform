# Docker Build Script - Workaround for OneDrive Issues
Write-Host "Building Docker containers..." -ForegroundColor Green
Write-Host ""

# Ensure we're in the right directory
$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $scriptPath

Write-Host "Step 1: Building backend..." -ForegroundColor Yellow
docker build -f backend/Dockerfile -t e-commercewebsite-backend ./backend
if ($LASTEXITCODE -ne 0) {
    Write-Host "Backend build failed!" -ForegroundColor Red
    exit 1
}

Write-Host "`nStep 2: Building frontend..." -ForegroundColor Yellow
docker build -f frontend/Dockerfile -t e-commercewebsite-frontend ./frontend
if ($LASTEXITCODE -ne 0) {
    Write-Host "Frontend build failed!" -ForegroundColor Red
    exit 1
}

Write-Host "`nStep 3: Starting services..." -ForegroundColor Yellow
docker-compose up -d

Write-Host "`n✅ Build complete! Services are starting..." -ForegroundColor Green
Write-Host "Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host "Backend: http://localhost:4000" -ForegroundColor Cyan

