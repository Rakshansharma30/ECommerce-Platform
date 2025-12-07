const { Client } = require('pg');
const bcrypt = require('bcrypt');

const client = new Client({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || 'ecommerce_user',
  password: process.env.DB_PASSWORD || 'ecommerce_pass',
  database: process.env.DB_NAME || 'ecommerce_db',
});

async function createAdmin() {
  try {
    await client.connect();
    console.log('Connected to database');

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@ecommerce.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
    const adminName = process.env.ADMIN_NAME || 'Admin User';

    // Check if admin already exists
    const checkResult = await client.query('SELECT id FROM users WHERE email = $1', [adminEmail]);
    
    if (checkResult.rows.length > 0) {
      console.log('Admin user already exists. Updating role...');
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      await client.query(
        'UPDATE users SET role = $1, password = $2 WHERE email = $3',
        ['admin', hashedPassword, adminEmail]
      );
      console.log(`✅ Admin user updated: ${adminEmail}`);
    } else {
      // Create admin user
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      const result = await client.query(
        'INSERT INTO users (name, email, password, role, "createdAt", "updatedAt") VALUES ($1, $2, $3, $4, NOW(), NOW()) RETURNING id, email, role',
        [adminName, adminEmail, hashedPassword, 'admin']
      );
      console.log(`✅ Admin user created: ${adminEmail}`);
      console.log(`   Password: ${adminPassword}`);
    }

    await client.end();
    process.exit(0);
  } catch (error) {
    console.error('Error creating admin user:', error);
    process.exit(1);
  }
}

createAdmin();

