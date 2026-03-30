const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const pool = require('../models').pool;

// App Store receipt validation (simplified)
router.post('/verify', async (req, res) => {
  const { receiptData } = req.body;
  // TODO: Integrate Apple Server-to-Server validation
  // For now, just mark user as subscribed
  res.json({ status: 'ok' });
});

// Simple usage endpoint
router.get('/usage', async (req, res) => {
  // TODO: Return usage stats for the authenticated user
  res.json({ usage: [] });
});

module.exports = router;
