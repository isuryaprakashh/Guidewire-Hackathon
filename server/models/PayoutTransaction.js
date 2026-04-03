const mongoose = require('mongoose');

const payoutTransactionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  policyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Policy', required: true },
  claimId: { type: mongoose.Schema.Types.ObjectId, ref: 'Claim', required: true },
  amount: { type: Number, required: true },
  payoutPerDay: { type: Number, required: true },
  triggerDays: { type: Number, required: true },
  method: { type: String, enum: ['UPI', 'IMPS', 'BANK'], default: 'UPI' },
  channelRef: { type: String, default: null }, // mock UPI / bank reference
  status: { type: String, enum: ['initiated', 'success', 'failed'], default: 'initiated' },
}, { timestamps: true });

module.exports = mongoose.model('PayoutTransaction', payoutTransactionSchema);

