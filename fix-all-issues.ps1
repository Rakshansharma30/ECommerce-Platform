# Fix All Issues Script
Write-Host "Fixing All Issues..." -ForegroundColor Green
Write-Host ""

# Step 1: Rebuild backend with root route fix
Write-Host "Step 1: Rebuilding backend..." -ForegroundColor Cyan
docker-compose build backend

# Step 2: Rebuild frontend with price updates
Write-Host "`nStep 2: Rebuilding frontend..." -ForegroundColor Cyan
docker-compose build frontend

# Step 3: Start ELK stack
Write-Host "`nStep 3: Starting ELK stack..." -ForegroundColor Cyan
docker-compose up -d elasticsearch kibana logstash

# Step 4: Restart all services
Write-Host "`nStep 4: Restarting all services..." -ForegroundColor Cyan
docker-compose up -d

# Step 5: Wait for services to be ready
Write-Host "`nStep 5: Waiting for services to start..." -ForegroundColor Cyan
Start-Sleep -Seconds 10

# Step 6: Create admin user
Write-Host "`nStep 6: Creating admin user..." -ForegroundColor Cyan
docker-compose exec -T backend node -e "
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
      console.log('Admin user updated');
    } else {
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      await client.query('INSERT INTO users (name, email, password, role, \"createdAt\", \"updatedAt\") VALUES (\$1, \$2, \$3, \$4, NOW(), NOW())', [adminName, adminEmail, hashedPassword, 'admin']);
      console.log('Admin user created');
    }
    
    await client.end();
  } catch (error) {
    console.error('Error:', error.message);
  }
})();
"

Write-Host "`n✅ All fixes applied!" -ForegroundColor Green
Write-Host ""
Write-Host "Access your application:" -ForegroundColor Yellow
Write-Host "  Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host "  Backend: http://localhost:4000" -ForegroundColor Cyan
Write-Host "  Kibana: http://localhost:5601" -ForegroundColor Cyan
Write-Host ""
Write-Host "Admin Login:" -ForegroundColor Yellow
Write-Host "  Email: admin@ecommerce.com" -ForegroundColor Cyan
Write-Host "  Password: admin123" -ForegroundColor Cyan
Write-Host "  Admin Panel: http://localhost:3000/admin" -ForegroundColor Cyan

