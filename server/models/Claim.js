const mongoose = require('mongoose');

const claimSchema = new mongoose.Schema({
  claimId: { type: String, unique: true, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  policyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Policy', required: true },
  trigger: {
    type: { type: String, required: true },
    description: String,
    dataSource: String,
    threshold: String,
    actualValue: String,
  },
  zone: { type: String, required: true },
  amount: { type: Number, required: true },
  status: {
    type: String,
    enum: ['triggered', 'verifying', 'approved', 'review', 'denied', 'paid', 'rejected'],
    default: 'triggered'
  },
  fraudDetails: {
    confidence: { type: Number, min: 0, max: 1 },
    reasons: [{ type: String }],
    explanation: { type: String },
  },
  exclusionRisk: { type: String, default: null },
  statusReason: { type: String, default: null },
  confidenceScore: { type: Number, min: 0, max: 100 },
  mlbvSignals: {
    deviceSensor: { score: Number, details: String },
    weatherConsensus: { score: Number, details: String },
    networkFingerprint: { score: Number, details: String },
    platformActivity: { score: Number, details: String },
    crowdIntelligence: { score: Number, details: String },
  },
  timeline: [{
    time: Date,
    event: String,
    type: { type: String, enum: ['trigger', 'verify', 'approve', 'review', 'deny', 'payout', 'flag'] }
  }],
  payoutMethod: { type: String, default: 'UPI' },
  payoutTime: Date,
  fraudFlags: [String],
}, { timestamps: true });

module.exports = mongoose.model('Claim', claimSchema);
