const express = require('express');
const router = express.Router();
const healthController = require('../controllers/healthController');

// Health Check Routes
router.get('/health', healthController.healthCheck);
router.get('/health/detailed', healthController.detailedHealthCheck);

// Version Route
router.get('/version', (req, res) => {
  res.json({
    version: process.env.APP_VERSION || '1.0.0',
    buildNumber: process.env.BUILD_NUMBER || 'local',
    environment: process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString()
  });
});

// Sample API Route
router.get('/status', (req, res) => {
  res.json({
    status: 'success',
    message: 'API is working correctly',
    data: {
      uptime: process.uptime(),
      timestamp: new Date().toISOString()
    }
  });
});

module.exports = router;