const express = require('express');
const auth = require('../middleware/auth');
const Test = require('../models/Test');
const Question = require('../models/Question');
const Result = require('../models/Result');
const User = require('../models/User');
const router = express.Router();

// GET /api/assessments/tests - Get all tests
router.get('/tests', async (req, res) => {
  try {
    const tests = await Test.find().sort({ testId: 1 });
    res.json(tests);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/assessments/tests/:testId/questions - Get questions for a test
router.get('/tests/:testId/questions', auth, async (req, res) => {
  try {
    const questions = await Question.find({ testId: req.params.testId })
      .select('-correctAnswer -explanation')
      .sort({ questionNumber: 1 });
    const test = await Test.findOne({ testId: req.params.testId });
    if (!test) return res.status(404).json({ message: 'Test not found' });
    res.json({ test, questions });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/assessments/submit - Submit test answers
router.post('/submit', auth, async (req, res) => {
  try {
    const { testId, answers, timeTaken } = req.body;
    const questions = await Question.find({ testId }).sort({ questionNumber: 1 });
    const test = await Test.findOne({ testId });
    if (!test || !questions.length) {
      return res.status(404).json({ message: 'Test not found' });
    }

    let score = 0;
    const maxScore = questions.length * 4;
    const processedAnswers = [];
    const skillScores = {};
    const skillCounts = {};

    questions.forEach((q, i) => {
      const selected = answers[i] !== undefined ? answers[i] : -1;
      const isCorrect = selected === q.correctAnswer;
      if (isCorrect) score += 4;
      else if (selected !== -1) score -= 1;

      processedAnswers.push({
        questionNumber: q.questionNumber,
        selected,
        correct: q.correctAnswer,
        isCorrect
      });

      if (q.skill) {
        if (!skillScores[q.skill]) { skillScores[q.skill] = 0; skillCounts[q.skill] = 0; }
        skillCounts[q.skill]++;
        if (isCorrect) skillScores[q.skill]++;
      }
    });

    const percentage = Math.max(0, Math.round((score / maxScore) * 100));
    let level = 'Needs Work';
    if (percentage >= 90) level = 'Expert';
    else if (percentage >= 70) level = 'Advanced';
    else if (percentage >= 50) level = 'Intermediate';
    else if (percentage >= 30) level = 'Beginner';

    const skillLevels = {};
    Object.keys(skillScores).forEach(skill => {
      skillLevels[skill] = Math.round((skillScores[skill] / skillCounts[skill]) * 100);
    });

    const result = new Result({
      userId: req.user._id,
      testId,
      testName: test.name,
      score: Math.max(0, score),
      maxScore,
      percentage,
      answers: processedAnswers,
      skillLevels,
      timeTaken: timeTaken || 0,
      level
    });

    await result.save();
    await User.findByIdAndUpdate(req.user._id, { $push: { completedTests: result._id } });

    res.json({ result });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET /api/assessments/results - Get user's results
router.get('/results', auth, async (req, res) => {
  try {
    const results = await Result.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/assessments/results/:id - Get specific result
router.get('/results/:id', auth, async (req, res) => {
  try {
    const result = await Result.findOne({ _id: req.params.id, userId: req.user._id });
    if (!result) return res.status(404).json({ message: 'Result not found' });
    const questions = await Question.find({ testId: result.testId }).sort({ questionNumber: 1 });
    res.json({ result, questions });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
