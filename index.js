const express = require('express');
const cors = require('cors');
const path = require('path');
const { initDb } = require('./database');
const { seedData } = require('./seed');

const authRoutes = require('./routes/auth');
const menuRoutes = require('./routes/menu');
const orderRoutes = require('./routes/orders');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Request logger
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  next();
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Food Ordering Server is running smoothly!' });
});

// Initialize database and start server
async function startServer() {
  try {
    await initDb();
    await seedData();

    app.listen(PORT, () => {
      console.log(`=================================================`);
      console.log(`🍔 Food Ordering Server running on http://localhost:${PORT}`);
      console.log(`=================================================`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

startServer();
