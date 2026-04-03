/**
 * Actuarial-style pricing helpers used by the premium engine.
 *
 * Formula (per spec):
 * premium = trigger_probability × avg_income_loss_per_day × exposure_days
 * Then adjusted by tier and city risk multipliers.
 */

function calculateWeeklyPremiumFromActuarialInputs({
  triggerProbability,          // 0-1
  avgIncomeLossPerDay,         // ₹
  exposureDays,                // days in week
  tierMultiplier = 1.0,
  cityRiskMultiplier = 1.0,
}) {
  const base = triggerProbability * avgIncomeLossPerDay * exposureDays;
  const adjusted = base * tierMultiplier * cityRiskMultiplier;
  return Math.round(Math.max(adjusted, 1)); // never 0
}

module.exports = {
  calculateWeeklyPremiumFromActuarialInputs,
};

