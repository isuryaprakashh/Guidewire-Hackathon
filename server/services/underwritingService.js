/**
 * Underwriting rules: who gets covered and in which tier.
 */

const MIN_ACTIVE_DAYS = 7;

function determineWorkerTier(activeDaysLast30) {
  if (activeDaysLast30 < 5) return 'low';
  if (activeDaysLast30 >= 20) return 'high';
  return 'standard';
}

function evaluateUnderwriting(user) {
  const reasons = [];

  if (!user.isActiveGigWorker) {
    reasons.push('Worker is not marked as an active gig worker.');
  }

  if (user.activeDaysLast30 < MIN_ACTIVE_DAYS) {
    reasons.push(`Requires minimum ${MIN_ACTIVE_DAYS} active delivery days in last 30 days.`);
  }

  const workerTier = determineWorkerTier(user.activeDaysLast30);

  const eligible = reasons.length === 0;

  return {
    eligible,
    workerTier,
    reasons,
  };
}

module.exports = {
  MIN_ACTIVE_DAYS,
  determineWorkerTier,
  evaluateUnderwriting,
};

