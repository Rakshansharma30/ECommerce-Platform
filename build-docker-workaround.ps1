# Docker Build Workaround for OneDrive Issues
# This script copies files to a temp location and builds from there

Write-Host "Docker Build Workaround for OneDrive" -ForegroundColor Green
Write-Host ""

$tempDir = "$env:TEMP\ecommerce-docker-build"
$sourceDir = (Get-Location).Path

Write-Host "Step 1: Creating temporary build directory..." -ForegroundColor Cyan
if (Test-Path $tempDir) {
    Remove-Item $tempDir -Recurse -Force
}
New-Item -ItemType Directory -Path $tempDir -Force | Out-Null

Write-Host "Step 2: Copying project files..." -ForegroundColor Cyan
Copy-Item -Path "$sourceDir\backend" -Destination "$tempDir\backend" -Recurse -Force
Copy-Item -Path "$sourceDir\frontend" -Destination "$tempDir\frontend" -Recurse -Force
Copy-Item -Path "$sourceDir\docker-compose.yml" -Destination "$tempDir\docker-compose.yml" -Force

Write-Host "Step 3: Updating docker-compose.yml for temp location..." -ForegroundColor Cyan
$composeContent = Get-Content "$tempDir\docker-compose.yml" -Raw
$composeContent = $composeContent -replace 'context: \./backend', "context: $tempDir\backend"
$composeContent = $composeContent -replace 'context: \./frontend', "context: $tempDir\frontend"
$composeContent = $composeContent -replace 'context: \./monitoring', "context: $sourceDir\monitoring"
Set-Content -Path "$tempDir\docker-compose.yml" -Value $composeContent

Write-Host "Step 4: Building Docker images from temp location..." -ForegroundColor Cyan
Set-Location $tempDir
docker-compose build

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "Build successful! Copying images back..." -ForegroundColor Green
    Set-Location $sourceDir
    
    Write-Host "Step 5: Starting services..." -ForegroundColor Cyan
    docker-compose up -d
    
    Write-Host ""
    Write-Host "Application is running!" -ForegroundColor Green
    Write-Host "Frontend: http://localhost:3000" -ForegroundColor Cyan
    Write-Host "Backend: http://localhost:4000" -ForegroundColor Cyan
    
    Write-Host ""
    Write-Host "Cleaning up temp directory..." -ForegroundColor Yellow
    Remove-Item $tempDir -Recurse -Force -ErrorAction SilentlyContinue
} else {
    Write-Host ""
    Write-Host "Build failed. Temp directory kept at: $tempDir" -ForegroundColor Red
    Set-Location $sourceDir
}

