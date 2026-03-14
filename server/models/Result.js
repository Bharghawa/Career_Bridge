const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  testId: { type: String, required: true },
  testName: { type: String, required: true },
  score: { type: Number, required: true },
  maxScore: { type: Number, required: true },
  percentage: { type: Number, required: true },
  answers: [{
    questionNumber: Number,
    selected: Number,
    correct: Number,
    isCorrect: Boolean
  }],
  skillLevels: { type: Map, of: Number },
  timeTaken: { type: Number, default: 0 },
  level: { type: String, enum: ['Expert', 'Advanced', 'Intermediate', 'Beginner', 'Needs Work'], default: 'Beginner' }
}, { timestamps: true });

module.exports = mongoose.model('Result', resultSchema);
