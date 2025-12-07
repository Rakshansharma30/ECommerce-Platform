# 🚀 Running the eCommerce Platform

## ✅ Current Status

All services are running! Your application is live at:

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:4000
- **API Docs:** http://localhost:4000/docs
- **Grafana:** http://localhost:3001 (admin/admin)

## 💰 Price Display Updated

All prices are now displayed in **Indian Rupees (₹)** with proper formatting:
- Example: ₹1,24,999 (instead of $124999)
- Uses Indian number formatting with commas

## 📦 Products

- **100 products** across 10 categories
- All products seeded and ready
- Images should be in: `frontend/public/images/products/`

## 🎯 Quick Start Commands

### Check if services are running:
```bash
docker-compose ps
```

### View logs:
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f frontend
docker-compose logs -f backend
```

### Restart services:
```bash
# Restart all
docker-compose restart

# Restart specific service
docker-compose restart frontend
docker-compose restart backend
```

### Stop services:
```bash
docker-compose down
```

### Start services:
```bash
docker-compose up -d
```

## 🔄 Rebuild After Code Changes

If you made code changes and need to rebuild:

```bash
# Rebuild and restart frontend
docker-compose up -d --build frontend

# Rebuild and restart backend
docker-compose up -d --build backend

# Rebuild everything
docker-compose up -d --build
```

## 🌐 Access the Application

1. **Open your browser** and go to: http://localhost:3000

2. **Browse Products:**
   - Click "Products" in the navigation
   - Use filters to search by category, price, etc.

3. **Register/Login:**
   - Click "Register" to create an account
   - Or "Login" if you already have one

4. **Shop:**
   - Add products to cart
   - Proceed to checkout
   - View order history

5. **Admin Panel** (if you're an admin):
   - Go to http://localhost:3000/admin
   - Manage products, orders, and users

## 🐛 Troubleshooting

### Frontend not loading?
```bash
docker-compose logs frontend
docker-compose restart frontend
```

### Backend errors?
```bash
docker-compose logs backend
docker-compose restart backend
```

### Database connection issues?
```bash
# Check if databases are healthy
docker-compose ps

# Restart databases
docker-compose restart postgres mongodb
```

### Port already in use?
- Change ports in `docker-compose.yml`
- Or stop the service using the port

## 📝 Next Steps

1. ✅ Application is running
2. ✅ Prices are in INR (₹)
3. ✅ 100 products are seeded
4. 📸 Add product images to `frontend/public/images/products/`
5. 👤 Create an admin account to manage products

## 🎉 You're All Set!

Your eCommerce platform is ready to use. Visit http://localhost:3000 to start shopping!

