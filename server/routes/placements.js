const express = require('express');
const Placement = require('../models/Placement');
const router = express.Router();

// GET /api/placements
router.get('/', async (req, res) => {
  try {
    const { type } = req.query;
    const filter = {};
    if (type) filter.type = type;
    const placements = await Placement.find(filter);
    res.json(placements);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
