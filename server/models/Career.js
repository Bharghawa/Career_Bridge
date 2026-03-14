const mongoose = require('mongoose');

const careerSchema = new mongoose.Schema({
  careerId: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  requiredSkills: [{
    skill: { type: String },
    minScore: { type: Number },
    testId: { type: String }
  }],
  salaryRange: { min: Number, max: Number, currency: { type: String, default: 'INR' } },
  demandLevel: { type: String, enum: ['High', 'Medium', 'Low'], default: 'Medium' },
  companies: [{ type: String }],
  roadmap: [{ step: Number, title: String, description: String }],
  icon: { type: String, default: '💼' }
});

module.exports = mongoose.model('Career', careerSchema);
