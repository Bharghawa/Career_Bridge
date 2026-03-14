const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');
const router = express.Router();

// PUT /api/users/profile - Update profile
router.put('/profile', auth, async (req, res) => {
  try {
    const { name, college, branch, year, interests, skills, careerGoal, onboardingComplete } = req.body;
    const updates = {};
    if (name) updates.name = name;
    if (college !== undefined) updates.college = college;
    if (branch !== undefined) updates.branch = branch;
    if (year !== undefined) updates.year = year;
    if (interests) updates.interests = interests;
    if (skills) updates.skills = skills;
    if (careerGoal !== undefined) updates.careerGoal = careerGoal;
    if (onboardingComplete !== undefined) updates.onboardingComplete = onboardingComplete;

    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select('-password');
    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/users/profile
router.get('/profile', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
