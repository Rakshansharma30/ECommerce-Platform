const { Client } = require('pg');
const bcrypt = require('bcrypt');

async function createAdminUser() {
  const client = new Client({
    host: 'localhost',
    port: 5432,
    user: 'ecommerce_user',
    password: 'ecommerce_pass',
    database: 'ecommerce_db',
  });

  try {
    await client.connect();
    console.log('✓ Connected to PostgreSQL');

    // Check if admin exists
    const checkResult = await client.query('SELECT id FROM "user" WHERE email = $1', ['admin@ecommerce.com']);
    
    if (checkResult.rows.length > 0) {
      console.log('ℹ Admin user already exists. Updating to admin role...');
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await client.query(
        'UPDATE "user" SET role = $1, password = $2 WHERE email = $3',
        ['admin', hashedPassword, 'admin@ecommerce.com']
      );
      console.log('✓ Admin user updated');
    } else {
      // Create admin user
      const hashedPassword = await bcrypt.hash('admin123', 10);
      const result = await client.query(
        'INSERT INTO "user" (name, email, password, role, "createdAt", "updatedAt") VALUES ($1, $2, $3, $4, NOW(), NOW()) RETURNING id, email, role',
        ['Admin User', 'admin@ecommerce.com', hashedPassword, 'admin']
      );
      console.log('✓ Admin user created');
    }

    console.log('\n📝 Admin Credentials:');
    console.log('   Email: admin@ecommerce.com');
    console.log('   Password: admin123');
    console.log('   Role: admin');

    await client.end();
    process.exit(0);
  } catch (error) {
    console.error('✗ Error:', error.message);
    process.exit(1);
  }
}

createAdminUser();
