const PayoutTransaction = require('../models/PayoutTransaction');

/**
 * payout = fixed_amount_per_day × number_of_trigger_days
 * For demo: fixed_amount_per_day is derived from worker's avgDailyEarning
 * (e.g., 60% replacement rate).
 */
function calculatePayout({ avgDailyEarning, triggerDays }) {
  const days = Math.max(triggerDays || 1, 1);
  const perDay = Math.round(avgDailyEarning * 0.6);
  const amount = perDay * days;
  return { amount, perDay, days };
}

/**
 * Mock payment processor – simulates UPI / IMPS transfer and records transaction.
 */
async function processPayoutAndRecord({
  user,
  policy,
  claim,
  payoutAmount,
  perDay,
  triggerDays,
  method = 'UPI',
}) {
  const channelRef = `UPI-${Date.now()}-${Math.floor(Math.random() * 9999)}`;

  const tx = await PayoutTransaction.create({
    userId: user._id,
    policyId: policy._id,
    claimId: claim._id,
    amount: payoutAmount,
    payoutPerDay: perDay,
    triggerDays,
    method,
    channelRef,
    status: 'success',
  });

  return tx;
}

module.exports = {
  calculatePayout,
  processPayoutAndRecord,
};

