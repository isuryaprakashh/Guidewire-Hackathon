const { getPortfolioMetrics } = require('./actuarialService');

/**
 * Simple scenario simulator for extreme events.
 * It DOES NOT mutate the database; it only projects extra claims/payouts.
 */

function getScenarioConfig(type) {
  switch (type) {
    case '14_day_continuous_rain':
      return {
        label: '14-Day Continuous Heavy Rain',
        triggerDays: 14,
        severityMultiplier: 2.0, // double normal payouts
      };
    case 'aqi_spike_week':
      return {
        label: '7-Day AQI > 400 Spike',
        triggerDays: 7,
        severityMultiplier: 1.5,
      };
    default:
      return {
        label: 'Custom Stress Scenario',
        triggerDays: 7,
        severityMultiplier: 1.0,
      };
  }
}

async function simulateExtremeScenario({
  type,
  avgDailyEarning = 1000,
  exposedWorkers = 1000,
}) {
  const baseMetrics = await getPortfolioMetrics();
  const scenario = getScenarioConfig(type);

  // Very simple projection: assume each exposed worker gets one payout per trigger day
  const payoutPerDayPerWorker = Math.round(avgDailyEarning * 0.6 * scenario.severityMultiplier);
  const totalScenarioPayout =
    payoutPerDayPerWorker * scenario.triggerDays * exposedWorkers;

  const projectedTotalClaims = baseMetrics.totalClaims + totalScenarioPayout;
  const projectedLossRatio =
    baseMetrics.totalPremium > 0
      ? (projectedTotalClaims / baseMetrics.totalPremium) * 100
      : 0;

  return {
    scenario: {
      type,
      label: scenario.label,
      triggerDays: scenario.triggerDays,
      severityMultiplier: scenario.severityMultiplier,
      exposedWorkers,
      payoutPerDayPerWorker,
    },
    current: {
      totalPremium: baseMetrics.totalPremium,
      totalClaims: baseMetrics.totalClaims,
      lossRatio: baseMetrics.lossRatio,
    },
    projected: {
      totalPremium: baseMetrics.totalPremium,
      totalClaims: projectedTotalClaims,
      lossRatio: projectedLossRatio,
      additionalPayouts: totalScenarioPayout,
    },
  };
}

module.exports = {
  simulateExtremeScenario,
};

