# PowerShell setup script for Windows

Write-Host "🚀 Setting up Enterprise eCommerce Platform..." -ForegroundColor Green

# Check if Node.js is installed
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Node.js is not installed. Please install Node.js 18+ first." -ForegroundColor Red
    exit 1
}

# Check if Docker is installed
if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Docker is not installed. Please install Docker Desktop first." -ForegroundColor Red
    exit 1
}

Write-Host "✅ Prerequisites check passed" -ForegroundColor Green

# Install root dependencies
Write-Host "📦 Installing root dependencies..." -ForegroundColor Yellow
npm install

# Install frontend dependencies
Write-Host "📦 Installing frontend dependencies..." -ForegroundColor Yellow
Set-Location frontend
npm install
Set-Location ..

# Install backend dependencies
Write-Host "📦 Installing backend dependencies..." -ForegroundColor Yellow
Set-Location backend
npm install
Set-Location ..

# Create environment files
Write-Host "📝 Creating environment files..." -ForegroundColor Yellow
if (-not (Test-Path backend\.env)) {
    Copy-Item backend\.env.example backend\.env
    Write-Host "✅ Created backend/.env (please update with your values)" -ForegroundColor Green
}

if (-not (Test-Path frontend\.env)) {
    Copy-Item frontend\.env.example frontend\.env
    Write-Host "✅ Created frontend/.env (please update with your values)" -ForegroundColor Green
}

# Start databases
Write-Host "🐳 Starting databases with Docker..." -ForegroundColor Yellow
docker-compose up -d postgres mongodb redis

Write-Host "⏳ Waiting for databases to be ready..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

# Run database migrations
Write-Host "🗄️  Running database migrations..." -ForegroundColor Yellow
Set-Location backend
npm run migration:run
Set-Location ..

Write-Host ""
Write-Host "✅ Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Update backend/.env and frontend/.env with your configuration"
Write-Host "2. Start the backend: cd backend; npm run start:dev"
Write-Host "3. Start the frontend: cd frontend; npm start"
Write-Host ""
Write-Host "Or use Docker Compose: docker-compose up -d" -ForegroundColor Cyan

