const express = require('express');
const router = express.Router();
const Score = require('../models/Score');

router.post('/save-score', async (req, res) => {
  try {
    const { email, topic, subject, score, total, pct } = req.body;

    const newScore = new Score({ email, topic, subject, score, total, pct });
    await newScore.save();

    res.json({ message: 'Score saved successfully!' });

  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.get('/performance/:email', async (req, res) => {
  try {
    const scores = await Score.find({ email: req.params.email })
                              .sort({ createdAt: -1 });
    res.json({ scores });

  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;