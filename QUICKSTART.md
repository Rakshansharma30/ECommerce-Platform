# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Option 1: Using Docker Compose (Recommended)

1. **Start all services:**
```bash
docker-compose up -d
```

2. **Access the application:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:4000
- API Docs: http://localhost:4000/docs
- Grafana: http://localhost:3001 (admin/admin)

### Option 2: Local Development Setup

1. **Run setup script:**
```bash
# Linux/Mac
chmod +x setup.sh
./setup.sh

# Windows
.\setup.ps1
```

2. **Start backend:**
```bash
cd backend
npm run start:dev
```

3. **Start frontend (in a new terminal):**
```bash
cd frontend
npm start
```

4. **Access the application:**
- Frontend: http://localhost:3000
- Backend: http://localhost:4000

## 🔑 Default Admin Account

To create an admin account, register a user and then update the role in the database:

```sql
UPDATE users SET role = 'admin' WHERE email = 'your-email@example.com';
```

Or use the admin panel (if you have admin access) to change user roles.

## 📝 First Steps

1. **Register a new account** at http://localhost:3000/register
2. **Create products** (admin only) at http://localhost:3000/admin/products
3. **Browse products** at http://localhost:3000/products
4. **Add to cart** and checkout
5. **View orders** at http://localhost:3000/orders

## 🐛 Troubleshooting

### Port already in use
Change ports in `docker-compose.yml` or `.env` files

### Database connection errors
- Ensure databases are running: `docker ps`
- Check connection strings in `.env` files
- Wait a few seconds for databases to initialize

### Frontend not connecting to backend
- Check `REACT_APP_API_URL` in `frontend/.env`
- Ensure backend is running on port 4000
- Check CORS settings in `backend/src/main.ts`

## 📚 Next Steps

- Read [DEPLOYMENT.md](./docs/DEPLOYMENT.md) for detailed setup
- Check [API.md](./docs/API.md) for API documentation
- Review [ARCHITECTURE.md](./docs/ARCHITECTURE.md) for system design
- See [SECURITY.md](./docs/SECURITY.md) for security best practices

