const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, default: '' },
  platform: { type: String, enum: ['Zomato', 'Swiggy', 'Zepto', 'Blinkit', 'Amazon', 'Flipkart'], required: true },
  zone: { type: String, required: true },
  pincode: { type: String, required: true },
  upiId: { type: String, required: true },
  avgDailyEarning: { type: Number, default: 1000 },
  role: { type: String, enum: ['worker', 'admin'], default: 'worker' },
  trustScore: { type: Number, default: 50, min: 0, max: 100 },
  riskProfile: {
    zoneRisk: { type: Number, default: 1.0 },
    riskLabel: { type: String, default: 'MEDIUM' },
    factors: [String]
  },
  totalEarningsProtected: { type: Number, default: 0 },
  totalClaimsPaid: { type: Number, default: 0 },
  subscriptionId: { type: String, default: null },
  autoRenew: { type: Boolean, default: false },
  password: { type: String, default: 'gigshield2026' }
}, { timestamps: true });

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.matchPassword = async function(password) {
  return await bcrypt.compare(password, this.password);
};

module.exports = mongoose.model('User', userSchema);
