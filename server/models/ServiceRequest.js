const mongoose = require('mongoose');

const serviceRequestSchema = new mongoose.Schema({
  serviceName: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  status: { type: String, enum: ['pending', 'reviewed', 'closed'], default: 'pending' },
}, { timestamps: true });

module.exports = mongoose.model('ServiceRequest', serviceRequestSchema);
