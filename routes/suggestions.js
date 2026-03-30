const express = require('express');
const router = express.Router();
const openai = require('../services/openai');
const authMiddleware = require('../middleware/auth');

router.post('/', authMiddleware, async (req, res) => {
  const { message, tone, purpose } = req.body;
  if (!message) return res.status(400).json({ error: 'Message required' });

  try {
    const suggestions = await openai.generateSuggestions(message, tone, purpose);
    res.json({ suggestions });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to generate suggestions' });
  }
});

module.exports = router;
