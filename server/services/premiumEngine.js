/**
 * GigShield AI — Premium Calculation Engine
 * Calculates personalized weekly premiums using zone risk, persona, and trust score.
 */

// Zone risk data — mapped down to hyper-local Pincodes
const ZONE_RISK_DATA = {
  '400053': { name: 'Andheri East, Mumbai', risk: 1.6, label: 'HIGH',   factors: ['Flood-prone (Mithi river)', 'Heavy monsoon rainfall', 'Waterlogging hotspot'] },
  '400050': { name: 'Bandra West, Mumbai', risk: 1.5, label: 'HIGH',   factors: ['Coastal flooding risk', 'Heavy rainfall zone', 'Traffic disruption prone'] },
  '110001': { name: 'Connaught Place, Delhi', risk: 1.4, label: 'HIGH',   factors: ['Severe winter AQI', 'Extreme summer heat', 'Political disruption zone'] },
  '122001': { name: 'Gurugram, NCR', risk: 1.5, label: 'HIGH',   factors: ['AQI frequently >400', 'Extreme heat 45°C+', 'Waterlogging in monsoon'] },
  '560034': { name: 'Koramangala, BLR', risk: 1.0, label: 'MEDIUM', factors: ['Occasional flooding', 'Moderate rain risk', 'Generally stable'] },
  '560102': { name: 'HSR Layout, BLR', risk: 0.6, label: 'LOW',    factors: ['Well-drained area', 'Moderate climate', 'Low disruption history'] },
  '600017': { name: 'T. Nagar, Chennai', risk: 1.3, label: 'MEDIUM', factors: ['Cyclone season risk', 'Northeast monsoon', 'Flood-prone pockets'] },
  '411057': { name: 'Hinjewadi, Pune', risk: 0.7, label: 'LOW',    factors: ['Low flood risk', 'Moderate rainfall', 'Stable weather'] },
};

// Persona factors — food delivery has baseline 1.0, q-commerce slightly higher
const PERSONA_FACTORS = {
  'Zomato':   1.0,
  'Swiggy':   1.0,
  'Zepto':    1.1,
  'Blinkit':  1.1,
  'Amazon':   0.9,
  'Flipkart': 0.9,
};

const BASE_RATE = 99; // Legacy base weekly premium in INR
const MAX_TRUST_DISCOUNT = 0.30; // 30% max discount

const { calculateWeeklyPremiumFromActuarialInputs } = require('./pricingService');

/**
 * Calculate weekly premium for a worker
 */
function calculatePremium({ zone, platform, trustScore = 50, avgDailyEarning = 1000, workerTier = 'standard' }) {
  const zoneData = ZONE_RISK_DATA[zone] || { risk: 1.0, label: 'MEDIUM', factors: [] };
  const zoneMultiplier = zoneData.risk;
  const personaFactor = PERSONA_FACTORS[platform] || 1.0;
  const trustDiscount = Math.min((trustScore / 100) * MAX_TRUST_DISCOUNT, MAX_TRUST_DISCOUNT);

  // Approximate trigger probability from zone risk (1.0 = medium ≈ 10% weekly trigger probability)
  const triggerProbability = 0.1 * zoneMultiplier; // kept very simple for hackathon
  const exposureDays = 5;

  // Tier multiplier: low tier = riskier (higher premium), high tier = more stable (slightly lower)
  const tierMultipliers = { low: 1.2, standard: 1.0, high: 0.85 };
  const tierMultiplier = tierMultipliers[workerTier] || 1.0;

  const actuarialPremium = calculateWeeklyPremiumFromActuarialInputs({
    triggerProbability,
    avgIncomeLossPerDay: avgDailyEarning,
    exposureDays,
    tierMultiplier,
    cityRiskMultiplier: zoneMultiplier,
  });

  // Apply existing platform and trust adjustments on top
  const weeklyPremium = Math.round(actuarialPremium * personaFactor * (1 - trustDiscount));
  const weeklyCoverage = avgDailyEarning * 5; // 5 working days coverage

  return {
    weeklyPremium,
    weeklyCoverage,
    breakdown: {
      baseRate: BASE_RATE,
      zoneMultiplier,
      zoneRiskLabel: zoneData.label,
      zoneFactors: zoneData.factors,
      personaFactor,
      platform,
      trustScore,
      trustDiscount: Math.round(trustDiscount * 100),
      avgDailyEarning,
    }
  };
}

/**
 * Get risk profile for a zone (Pincode)
 */
function getZoneRiskProfile(zone) {
  return ZONE_RISK_DATA[zone] || { name: 'Unknown Pincode', risk: 1.0, label: 'MEDIUM', factors: ['No specific data available'] };
}

/**
 * Get all zones with risk data
 */
function getAllZones() {
  return Object.entries(ZONE_RISK_DATA).map(([pincode, data]) => ({
    id: pincode,
    ...data
  }));
}

module.exports = { calculatePremium, getZoneRiskProfile, getAllZones, ZONE_RISK_DATA };
