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
    console.log('Connected to database');
    
    const adminEmail = 'admin@ecommerce.com';
    const adminPassword = 'admin123';
    const adminName = 'Admin User';
    
    const checkResult = await client.query('SELECT id FROM users WHERE email = $1', [adminEmail]);
    
    if (checkResult.rows.length > 0) {
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      await client.query('UPDATE users SET role = $1, password = $2 WHERE email = $3', ['admin', hashedPassword, adminEmail]);
      console.log('✅ Admin user updated');
    } else {
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      await client.query('INSERT INTO users (name, email, password, role, "createdAt", "updatedAt") VALUES ($1, $2, $3, $4, NOW(), NOW())', [adminName, adminEmail, hashedPassword, 'admin']);
      console.log('✅ Admin user created');
    }
    
    console.log('Email:', adminEmail);
    console.log('Password:', adminPassword);
    
    await client.end();
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
})();

