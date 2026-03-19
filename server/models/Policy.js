const mongoose = require('mongoose');

const policySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  weekStart: { type: Date, required: true },
  weekEnd: { type: Date, required: true },
  premium: { type: Number, required: true },
  coverage: { type: Number, required: true },
  status: { type: String, enum: ['active', 'expired', 'cancelled'], default: 'active' },
  autoRenew: { type: Boolean, default: true },
  triggers: [{
    type: { type: String },
    threshold: String,
    active: { type: Boolean, default: true }
  }],
  zoneRiskMultiplier: { type: Number, default: 1.0 },
  personaFactor: { type: Number, default: 1.0 },
  trustDiscount: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Policy', policySchema);
