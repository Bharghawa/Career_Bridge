const express = require('express');
const Course = require('../models/Course');
const router = express.Router();

// GET /api/courses
router.get('/', async (req, res) => {
  try {
    const { skill, level } = req.query;
    const filter = {};
    if (skill) filter.skill = new RegExp(skill, 'i');
    if (level) filter.level = level;
    const courses = await Course.find(filter);
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
