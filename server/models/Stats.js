const mongoose = require('mongoose');

const statsSchema = new mongoose.Schema({
  projects: { type: Number, default: 0 },
  clients: { type: Number, default: 0 },
  countries: { type: Number, default: 0 },
  years: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Stats', statsSchema);
