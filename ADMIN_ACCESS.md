# 🔐 Admin Access Guide

## Creating Admin User

### Option 1: Using Docker Exec (Recommended)

```powershell
docker-compose exec backend node -e "
const { Client } = require('pg');
const bcrypt = require('bcrypt');

const client = new Client({
  host: 'postgres',
  port: 5432,
  user: 'ecommerce_user',
  password: 'ecommerce_pass',
  database: 'ecommerce_db',
});

(async () => {
  try {
    await client.connect();
    const adminEmail = 'admin@ecommerce.com';
    const adminPassword = 'admin123';
    const adminName = 'Admin User';
    
    const checkResult = await client.query('SELECT id FROM users WHERE email = \$1', [adminEmail]);
    
    if (checkResult.rows.length > 0) {
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      await client.query('UPDATE users SET role = \$1, password = \$2 WHERE email = \$3', ['admin', hashedPassword, adminEmail]);
      console.log('✅ Admin user updated');
    } else {
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      await client.query('INSERT INTO users (name, email, password, role, \"createdAt\", \"updatedAt\") VALUES (\$1, \$2, \$3, \$4, NOW(), NOW())', [adminName, adminEmail, hashedPassword, 'admin']);
      console.log('✅ Admin user created');
    }
    
    await client.end();
  } catch (error) {
    console.error('Error:', error.message);
  }
})();
"
```

### Option 2: Using Script

```powershell
# Copy script to container
docker cp backend/src/scripts/create-admin.js ecommerce-backend:/app/create-admin.js

# Run script
docker-compose exec backend node create-admin.js
```

### Option 3: Register and Update Role

1. **Register a new user** at http://localhost:3000/register
2. **Login** to get your user ID
3. **Update role to admin** using the API:

```powershell
# First, login to get token
$response = Invoke-RestMethod -Uri "http://localhost:4000/auth/login" -Method POST -Body (@{
  email = "your-email@example.com"
  password = "your-password"
} | ConvertTo-Json) -ContentType "application/json"

$token = $response.access_token

# Then update role (replace USER_ID with your user ID)
Invoke-RestMethod -Uri "http://localhost:4000/admin/users/1/role" -Method PUT -Headers @{
  Authorization = "Bearer $token"
} -Body (@{
  role = "admin"
} | ConvertTo-Json) -ContentType "application/json"
```

## Default Admin Credentials

After running the script:
- **Email:** `admin@ecommerce.com`
- **Password:** `admin123`
- **Admin Panel:** http://localhost:3000/admin

## Accessing Admin Panel

1. **Login** at http://localhost:3000/login with admin credentials
2. **Navigate** to http://localhost:3000/admin
3. **Available features:**
   - Dashboard with statistics
   - Product management (CRUD)
   - Order management
   - User management (view and update roles)

## Admin Routes

- `/admin/dashboard` - Admin dashboard
- `/admin/products` - Product management
- `/admin/orders` - Order management
- `/admin/users` - User management

## Security Note

⚠️ **Change the default password in production!**

