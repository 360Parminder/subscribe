require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const subscriptionRoutes = require('./routes/subscription');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors(
  allowlist = ['https://kosh.uno'],
));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', subscriptionRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ 
    success: true, 
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
