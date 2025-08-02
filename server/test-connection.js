const { Pool } = require('pg');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

console.log('🔍 TESTING BASIC CONNECTION');
console.log('===========================');

// Try connecting without specifying a database first
const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: 'postgres' // Connect to default postgres database
});

pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ CONNECTION FAILED');
    console.error('Error:', err.message);
    console.error('Code:', err.code);
    
    if (err.code === '28P01') {
      console.log('\n🔑 PASSWORD ISSUE DETECTED');
      console.log('   - The password in your .env file is incorrect');
      console.log('   - Or there might be special characters in the password');
      console.log('   - Try wrapping the password in quotes in .env file');
    }
  } else {
    console.log('✅ BASIC CONNECTION SUCCESSFUL!');
    console.log('   Server time:', res.rows[0].now);
    
    // Now try to connect to eco_shop database
    console.log('\n🔍 TESTING eco_shop DATABASE...');
    const ecoPool = new Pool({
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: 'eco_shop'
    });
    
    ecoPool.query('SELECT NOW()', (err2, res2) => {
      if (err2) {
        console.error('❌ eco_shop DATABASE CONNECTION FAILED');
        console.error('Error:', err2.message);
        console.error('Code:', err2.code);
        
        if (err2.code === '3D000') {
          console.log('\n🗄️ DATABASE DOES NOT EXIST');
          console.log('   - Create the "eco_shop" database in pgAdmin 4');
        }
      } else {
        console.log('✅ eco_shop DATABASE CONNECTION SUCCESSFUL!');
      }
      ecoPool.end();
    });
  }
  pool.end();
}); 