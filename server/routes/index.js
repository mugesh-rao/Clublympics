const express = require('express');
const router = express.Router();

const resultRoutes = require('./results');
const adminRoutes = require('./admin');
const uploadRoutes = require('./upload');
const certificateRoutes = require('./certificates');



router.use('/results', resultRoutes);
router.use('/admin', adminRoutes);
router.use('/upload', uploadRoutes);
router.use('/certificates', certificateRoutes);

// API health check
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'API is running',
    timestamp: new Date().toISOString(),
    version: process.env.API_VERSION || '1.0.0'
  });
});

// API documentation endpoint
router.get('/', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Clublympics API',
    version: process.env.API_VERSION || '1.0.0',
    endpoints: {
      auth: '/api/auth',
      users: '/api/users',
      events: '/api/events',
      results: '/api/results',
      admin: '/api/admin',
      upload: '/api/upload',
      certificates: '/api/certificates',
      health: '/api/health'
    },
    documentation: 'https://docs.clublympics.com'
  });
});

module.exports = router;