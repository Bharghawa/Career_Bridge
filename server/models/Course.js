const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  courseId: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  platform: { type: String, required: true },
  url: { type: String, required: true },
  skill: { type: String, required: true },
  level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
  duration: { type: String, default: '' },
  isFree: { type: Boolean, default: false },
  rating: { type: Number, default: 4.0 },
  icon: { type: String, default: '📚' }
});

module.exports = mongoose.model('Course', courseSchema);
