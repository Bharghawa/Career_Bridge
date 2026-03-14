const express = require('express');
const auth = require('../middleware/auth');
const Career = require('../models/Career');
const Result = require('../models/Result');
const router = express.Router();

// GET /api/careers - Get all careers
router.get('/', async (req, res) => {
  try {
    const careers = await Career.find();
    res.json(careers);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/careers/recommendations - Get personalized recommendations
router.get('/recommendations', auth, async (req, res) => {
  try {
    const results = await Result.find({ userId: req.user._id });
    const careers = await Career.find();
    const user = req.user;

    const testScores = {};
    results.forEach(r => {
      if (!testScores[r.testId] || r.createdAt > testScores[r.testId].createdAt) {
        testScores[r.testId] = r;
      }
    });

    const recommendations = careers.map(career => {
      let skillScore = 0;
      let maxSkillScore = 0;

      career.requiredSkills.forEach(rs => {
        maxSkillScore += 100;
        const result = testScores[rs.testId];
        if (result) {
          skillScore += result.percentage;
        }
      });

      const skillMatch = maxSkillScore > 0 ? Math.round((skillScore / maxSkillScore) * 100) : 0;

      let interestMatch = 0;
      if (user.interests && user.interests.length) {
        const careerKeywords = career.title.toLowerCase().split(' ');
        const matchCount = user.interests.filter(i =>
          careerKeywords.some(k => i.toLowerCase().includes(k) || k.includes(i.toLowerCase()))
        ).length;
        interestMatch = Math.min(100, Math.round((matchCount / Math.max(1, user.interests.length)) * 100));
      }

      const totalScore = Math.round(skillMatch * 0.6 + interestMatch * 0.4);

      const gaps = [];
      career.requiredSkills.forEach(rs => {
        const result = testScores[rs.testId];
        const currentScore = result ? result.percentage : 0;
        if (currentScore < rs.minScore) {
          gaps.push({ skill: rs.skill, required: rs.minScore, current: currentScore, gap: rs.minScore - currentScore });
        }
      });

      return {
        ...career.toObject(),
        matchScore: totalScore,
        skillMatch,
        interestMatch,
        gaps
      };
    });

    recommendations.sort((a, b) => b.matchScore - a.matchScore);
    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
