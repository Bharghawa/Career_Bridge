const mongoose = require('mongoose');

const testSchema = new mongoose.Schema({
  testId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  category: { type: String, enum: ['Technical', 'Aptitude', 'Behavioral'], required: true },
  description: { type: String, required: true },
  duration: { type: Number, required: true },
  totalQuestions: { type: Number, required: true },
  difficulty: { type: String, default: 'Mixed' },
  icon: { type: String, default: '📝' },
  skills: [{ type: String }]
}, { timestamps: true });

module.exports = mongoose.model('Test', testSchema);
