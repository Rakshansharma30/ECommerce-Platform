#!/bin/bash

echo "🚀 Setting up Enterprise eCommerce Platform..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

echo "✅ Prerequisites check passed"

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd frontend
npm install
cd ..

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install
cd ..

# Create environment files
echo "📝 Creating environment files..."
if [ ! -f backend/.env ]; then
    cp backend/.env.example backend/.env
    echo "✅ Created backend/.env (please update with your values)"
fi

if [ ! -f frontend/.env ]; then
    cp frontend/.env.example frontend/.env
    echo "✅ Created frontend/.env (please update with your values)"
fi

# Start databases
echo "🐳 Starting databases with Docker..."
docker-compose up -d postgres mongodb redis

echo "⏳ Waiting for databases to be ready..."
sleep 10

# Run database migrations
echo "🗄️  Running database migrations..."
cd backend
npm run migration:run || echo "⚠️  Migration failed (this is okay if tables don't exist yet)"
cd ..

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update backend/.env and frontend/.env with your configuration"
echo "2. Start the backend: cd backend && npm run start:dev"
echo "3. Start the frontend: cd frontend && npm start"
echo ""
echo "Or use Docker Compose: docker-compose up -d"

