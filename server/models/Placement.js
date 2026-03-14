const mongoose = require('mongoose');

const placementSchema = new mongoose.Schema({
  placementId: { type: String, required: true, unique: true },
  company: { type: String, required: true },
  logo: { type: String, default: '' },
  roles: [{
    title: { type: String },
    skills: [{ type: String }],
    package: { type: String }
  }],
  type: { type: String, enum: ['Product', 'Service', 'Startup', 'MNC'], default: 'Product' },
  location: [{ type: String }],
  description: { type: String, default: '' },
  hiringProcess: [{ type: String }]
});

module.exports = mongoose.model('Placement', placementSchema);
