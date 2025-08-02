const { Pool } = require('pg');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config({ path: './.env' });

// Debug: Log environment variables (without password for security)
console.log('=== DATABASE CONNECTION DEBUG ===');
console.log('DB_HOST:', process.env.DB_HOST);
console.log('DB_PORT:', process.env.DB_PORT);
console.log('DB_NAME:', process.env.DB_NAME);
console.log('DB_USER:', process.env.DB_USER);
console.log('DB_PASSWORD:', process.env.DB_PASSWORD ? '***SET***' : '***NOT SET***');
console.log('JWT_SECRET:', process.env.JWT_SECRET ? '***SET***' : '***NOT SET***');
console.log('================================');

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

// Test the connection with more detailed error handling
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ DATABASE CONNECTION FAILED ❌');
    console.error('Error details:', err.message);
    console.error('Error code:', err.code);
    console.error('Error detail:', err.detail);
    console.error('Error hint:', err.hint);
    console.error('Full error object:', err);
    
    // Common error solutions
    if (err.code === '28P01') {
      console.error('🔑 SOLUTION: Password authentication failed. Check your DB_PASSWORD in .env file.');
    } else if (err.code === 'ECONNREFUSED') {
      console.error('🔌 SOLUTION: PostgreSQL service is not running. Start it in Windows Services.');
    } else if (err.code === '3D000') {
      console.error('🗄️ SOLUTION: Database does not exist. Create the "eco_shop" database in pgAdmin.');
    }
  } else {
    console.log('✅ DATABASE CONNECTION SUCCESSFUL ✅');
    console.log('Connected to database:', process.env.DB_NAME);
    console.log('Server time:', res.rows[0].now);
  }
});

module.exports = pool;