# Fix OneDrive Docker Build Issues
Write-Host "Fixing OneDrive Docker Build Issues..." -ForegroundColor Yellow
Write-Host ""

# Step 1: Check OneDrive
Write-Host "Step 1: Checking OneDrive sync status..." -ForegroundColor Cyan
$onedrive = Get-Process -Name "OneDrive" -ErrorAction SilentlyContinue
if ($onedrive) {
    Write-Host "WARNING: OneDrive is running. Ensure all files are fully synced." -ForegroundColor Yellow
    Write-Host "Check the OneDrive icon in system tray." -ForegroundColor White
    Write-Host ""
}

# Step 2: Fix file encodings
Write-Host "Step 2: Fixing file encodings..." -ForegroundColor Cyan
$files = @(
    "backend/Dockerfile",
    "frontend/Dockerfile",
    "backend/nest-cli.json",
    "frontend/nginx.conf"
)

foreach ($file in $files) {
    if (Test-Path $file) {
        try {
            $fullPath = (Resolve-Path $file).Path
            $content = Get-Content $fullPath -Raw -Encoding UTF8
            $utf8NoBom = New-Object System.Text.UTF8Encoding $false
            [System.IO.File]::WriteAllText($fullPath, $content, $utf8NoBom)
            Write-Host "   Fixed: $file" -ForegroundColor Green
        }
        catch {
            Write-Host "   Error: $file" -ForegroundColor Red
        }
    }
}

# Step 3: Try building
Write-Host ""
Write-Host "Step 3: Attempting Docker build..." -ForegroundColor Cyan
Write-Host ""

docker-compose build

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "Build successful! Starting services..." -ForegroundColor Green
    docker-compose up -d
    Write-Host ""
    Write-Host "Application is running!" -ForegroundColor Green
    Write-Host "Frontend: http://localhost:3000" -ForegroundColor Cyan
    Write-Host "Backend: http://localhost:4000" -ForegroundColor Cyan
} else {
    Write-Host ""
    Write-Host "Build failed. Solutions:" -ForegroundColor Red
    Write-Host "1. Ensure OneDrive is fully synced" -ForegroundColor Yellow
    Write-Host "2. Restart Docker Desktop" -ForegroundColor Yellow
    Write-Host "3. Move project outside OneDrive" -ForegroundColor Yellow
    Write-Host "4. Add project to Docker Desktop File Sharing" -ForegroundColor Yellow
}
