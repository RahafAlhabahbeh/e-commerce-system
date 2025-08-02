const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config({ path: './.env' });

// Debug: Check if .env file is loaded
console.log('=== SERVER STARTUP DEBUG ===');
console.log('Environment file loaded:', process.env.DB_HOST ? 'YES' : 'NO');
console.log('PORT:', process.env.PORT || 5000);
console.log('===========================');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import routes
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ message: 'Eco Shop API is running!' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('❌ SERVER ERROR ❌');
  console.error('Error stack:', err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌐 API available at: http://localhost:${PORT}`);
  console.log(`🔍 Health check: http://localhost:${PORT}/api/health`);
}); 