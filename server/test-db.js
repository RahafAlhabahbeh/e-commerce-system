const { Pool } = require('pg');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config({ path: './.env' });

console.log('🔍 DATABASE CONNECTION TEST');
console.log('==========================');

// Check if .env file exists and is loaded
if (!process.env.DB_HOST) {
  console.error('❌ .env file not found or not loaded!');
  console.log('📝 Please create server/.env file with:');
  console.log('DB_HOST=localhost');
  console.log('DB_PORT=5432');
  console.log('DB_NAME=eco_shop');
  console.log('DB_USER=postgres');
  console.log('DB_PASSWORD=your_password');
  process.exit(1);
}

console.log('✅ .env file loaded successfully');
console.log('📊 Environment variables:');
console.log('  DB_HOST:', process.env.DB_HOST);
console.log('  DB_PORT:', process.env.DB_PORT);
console.log('  DB_NAME:', process.env.DB_NAME);
console.log('  DB_USER:', process.env.DB_USER);
console.log('  DB_PASSWORD:', process.env.DB_PASSWORD ? '***SET***' : '❌ NOT SET');

// Test database connection
const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

console.log('\n🔌 Testing database connection...');

pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ DATABASE CONNECTION FAILED');
    console.error('Error:', err.message);
    console.error('Code:', err.code);
    
    // Provide specific solutions based on error code
    switch (err.code) {
      case '28P01':
        console.log('\n🔑 SOLUTION: Password authentication failed');
        console.log('   - Check your DB_PASSWORD in .env file');
        console.log('   - Make sure it matches your PostgreSQL password');
        break;
      case 'ECONNREFUSED':
        console.log('\n🔌 SOLUTION: PostgreSQL service not running');
        console.log('   - Open Windows Services (services.msc)');
        console.log('   - Find "postgresql-x64-15" and start it');
        break;
      case '3D000':
        console.log('\n🗄️ SOLUTION: Database does not exist');
        console.log('   - Open pgAdmin 4');
        console.log('   - Create database named "eco_shop"');
        break;
      default:
        console.log('\n❓ Unknown error - check PostgreSQL installation');
    }
  } else {
    console.log('✅ DATABASE CONNECTION SUCCESSFUL!');
    console.log('   Connected to:', process.env.DB_NAME);
    console.log('   Server time:', res.rows[0].now);
    
    // Test if tables exist
    console.log('\n📋 Testing if tables exist...');
    pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `, (err, res) => {
      if (err) {
        console.error('❌ Error checking tables:', err.message);
      } else {
        console.log('📊 Found tables:', res.rows.map(row => row.table_name));
        if (res.rows.length === 0) {
          console.log('⚠️  No tables found - you need to run the SQL script');
        }
      }
      pool.end();
    });
  }
}); 