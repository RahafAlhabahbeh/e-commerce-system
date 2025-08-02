# 🌱 Eco Shop - Full-Stack Online Shop

A modern, responsive full-stack e-commerce application built with React, Express, and PostgreSQL. This project demonstrates how to build a complete online shop with user authentication, product management, shopping cart functionality, and admin tools.

## ✨ Features

### 🔐 Authentication & Security
- **User Registration & Login** - Secure signup and login with JWT tokens
- **Password Hashing** - Bcrypt encryption for password security
- **Protected Routes** - Role-based access control for admin features
- **Form Validation** - Client and server-side validation

### 🛍️ Shopping Experience
- **Product Catalog** - Browse and search eco-friendly products
- **Product Details** - Detailed product pages with images and descriptions
- **Shopping Cart** - Add, remove, and update cart items
- **Checkout Process** - Complete order placement with order confirmation
- **Order History** - Track order status and history

### 🛠️ Admin Tools
- **Product Management** - Add, edit, and delete products
- **Inventory Control** - Manage stock quantities
- **Order Management** - View and update order statuses
- **User Management** - Admin dashboard for customer orders

### 📱 Responsive Design
- **Mobile-First** - Optimized for all device sizes
- **Bootstrap 5** - Modern, clean UI components
- **Eco Theme** - Green color scheme promoting sustainability

## 🏗️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and context
- **React Router** - Client-side routing
- **Bootstrap 5** - Responsive UI framework
- **React Icons** - Beautiful icon library
- **Axios** - HTTP client for API calls

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **PostgreSQL** - Relational database
- **JWT** - JSON Web Tokens for authentication
- **Bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing

### Database
- **PostgreSQL** - Primary database
- **pg** - PostgreSQL client for Node.js
- **Structured Schema** - Users, products, orders, and order items

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <repository-url>
cd eco-shop
```

### 2. Install Dependencies
```bash
# Install root dependencies
npm install

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 3. Database Setup
1. Create a PostgreSQL database named `eco_shop`
2. Update the database configuration in `server/config.env`:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=eco_shop
DB_USER=your_username
DB_PASSWORD=your_password
JWT_SECRET=your-super-secret-jwt-key
PORT=5000
```

3. Run the database initialization script:
```bash
cd server
psql -U your_username -d eco_shop -f models/init.sql
```

### 4. Start the Application
```bash
# From the root directory
npm run dev
```

This will start both the backend server (port 5000) and frontend development server (port 3000).

## 📁 Project Structure

```
eco-shop/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── contexts/      # React context providers
│   │   ├── pages/         # Page components
│   │   └── App.jsx        # Main app component
│   └── package.json
├── server/                 # Express backend
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Custom middleware
│   ├── models/           # Database models and SQL
│   ├── routes/           # API routes
│   ├── config.env        # Environment variables
│   └── server.js         # Main server file
└── package.json          # Root package.json
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/search` - Search products
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/my-orders` - Get user orders
- `GET /api/orders` - Get all orders (admin)
- `PUT /api/orders/:id/status` - Update order status (admin)

## 🎨 Key Features Explained

### Shopping Cart
- **Local Storage** - Cart persists across browser sessions
- **Real-time Updates** - Cart updates immediately when items are added/removed
- **Quantity Management** - Users can adjust quantities in cart
- **Total Calculation** - Automatic price calculations

### Product Management
- **CRUD Operations** - Full create, read, update, delete functionality
- **Image Support** - Product images with fallback handling
- **Stock Tracking** - Real-time inventory management
- **Category Filtering** - Organize products by categories

### Order System
- **Transaction Safety** - Database transactions ensure data integrity
- **Status Tracking** - Order status updates (pending, processing, shipped, delivered)
- **Order History** - Complete order tracking for users and admins

## 🔒 Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - Bcrypt encryption for user passwords
- **Input Validation** - Server-side validation for all inputs
- **CORS Protection** - Cross-origin request handling
- **Role-based Access** - Admin-only routes and features

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- Desktop computers
- Tablets
- Mobile phones
- All modern browsers

## 🚀 Deployment

### Environment Variables
Make sure to set up the following environment variables for production:

```env
DB_HOST=your-db-host
DB_PORT=5432
DB_NAME=eco_shop
DB_USER=your-db-user
DB_PASSWORD=your-db-password
JWT_SECRET=your-production-jwt-secret
PORT=5000
NODE_ENV=production
```

### Build for Production
```bash
# Build the React app
cd client
npm run build

# Start the production server
cd ../server
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Bootstrap for the responsive UI framework
- React Icons for the beautiful icon library
- Unsplash for the sample product images
- The eco-friendly community for inspiration

---

**Happy coding! 🌱💚** 