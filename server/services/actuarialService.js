const Policy = require('../models/Policy');
const Claim = require('../models/Claim');

/**
 * Aggregates portfolio metrics needed for BCR / loss ratio checks.
 */
async function getPortfolioMetrics() {
  const [premiumAgg, claimsAgg] = await Promise.all([
    Policy.aggregate([
      { $group: { _id: null, totalPremium: { $sum: '$premium' } } },
    ]),
    Claim.aggregate([
      { $match: { status: { $in: ['approved', 'paid'] } } },
      { $group: { _id: null, totalClaims: { $sum: '$amount' } } },
    ]),
  ]);

  const totalPremium = premiumAgg[0]?.totalPremium || 0;
  const totalClaims = claimsAgg[0]?.totalClaims || 0;
  const lossRatio = totalPremium > 0 ? (totalClaims / totalPremium) * 100 : 0;

  return { totalPremium, totalClaims, lossRatio };
}

module.exports = {
  getPortfolioMetrics,
};

