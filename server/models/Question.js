const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  testId: { type: String, required: true, index: true },
  questionNumber: { type: Number, required: true },
  text: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswer: { type: Number, required: true },
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], required: true },
  explanation: { type: String, default: '' },
  skill: { type: String, default: '' }
});

module.exports = mongoose.model('Question', questionSchema);
