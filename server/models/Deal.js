const mongoose = require('mongoose');

const dealSchema = new mongoose.Schema({
  partner: { type: String, required: true },
  title: { type: String, required: true },
  description: String,
  category: { type: String, required: true },
  isLocked: { type: Boolean, default: false },
  value: { type: String, required: true }, // e.g., "$10k Credit"
  logoUrl: String
}, { timestamps: true });

module.exports = mongoose.model('Deal', dealSchema);