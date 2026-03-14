const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, minlength: 6 },
  googleId: { type: String, unique: true, sparse: true },
  authProvider: { type: String, enum: ['local', 'google'], default: 'local' },
  college: { type: String, default: '' },
  branch: { type: String, default: '' },
  year: { type: String, default: '' },
  interests: [{ type: String }],
  skills: [{
    name: { type: String },
    level: { type: Number, min: 0, max: 100, default: 0 }
  }],
  careerGoal: { type: String, default: '' },
  completedTests: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Result' }],
  onboardingComplete: { type: Boolean, default: false },
  avatar: { type: String, default: '' }
}, { timestamps: true });

userSchema.pre('save', async function(next) {
  if (!this.isModified('password') || !this.password) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
