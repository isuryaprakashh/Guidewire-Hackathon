/**
 * GigShield AI — Fraud Detection Service (MLBV)
 * Multi-Layer Behavioral Verification system for anti-spoofing
 */

/**
 * Run MLBV verification on a claim
 * Returns confidence score (0-100) and signal details
 */
function verifyClaimMLBV(claimData) {
  const signals = {};
  let totalScore = 0;
  let signalCount = 5;

  // Signal 1: Device Sensor Fusion (20% weight)
  signals.deviceSensor = analyzeDeviceSensors(claimData.sensorData);
  totalScore += signals.deviceSensor.score * 0.20;

  // Signal 2: Weather Consensus (25% weight)
  signals.weatherConsensus = checkWeatherConsensus(claimData.zone, claimData.weatherData);
  totalScore += signals.weatherConsensus.score * 0.25;

  // Signal 3: Network Fingerprinting (20% weight)
  signals.networkFingerprint = analyzeNetworkData(claimData.networkData, claimData.zone);
  totalScore += signals.networkFingerprint.score * 0.20;

  // Signal 4: Platform Activity Correlation (20% weight)
  signals.platformActivity = checkPlatformActivity(claimData.platformData);
  totalScore += signals.platformActivity.score * 0.20;

  // Signal 5: Crowd Intelligence (15% weight)
  signals.crowdIntelligence = analyzeCrowdPatterns(claimData.zone, claimData.timestamp);
  totalScore += signals.crowdIntelligence.score * 0.15;

  const confidenceScore = Math.round(totalScore);

  // Determine action based on confidence
  let action;
  if (confidenceScore >= 80) action = 'auto_approve';
  else if (confidenceScore >= 60) action = 'fast_track_review';
  else if (confidenceScore >= 40) action = 'enhanced_verification';
  else if (confidenceScore >= 20) action = 'manual_review';
  else action = 'flag_investigation';

  return { confidenceScore, action, signals };
}

/**
 * Signal 1: Device Sensor Analysis
 * Checks accelerometer/gyroscope for outdoor activity patterns
 */
function analyzeDeviceSensors(sensorData) {
  if (!sensorData) {
    return { score: 60, details: 'No sensor data available — neutral score applied' };
  }

  // Simulate ML model output
  const { accelerometer, gyroscope, barometer } = sensorData;
  let score = 70; // default

  // Check for movement patterns consistent with outdoor activity
  if (accelerometer?.variance > 0.5) score += 10; // micro-movements detected
  if (gyroscope?.rotationCount > 5) score += 5; // orientation changes
  if (barometer?.matchesOutdoor) score += 15; // pressure matches outdoor conditions

  // Red flags
  if (accelerometer?.variance < 0.05) score -= 30; // too steady (stationary)
  if (barometer?.matchesIndoor) score -= 20; // indoor pressure

  return {
    score: Math.max(0, Math.min(100, score)),
    details: score > 70 ? 'Outdoor activity pattern confirmed' :
             score > 40 ? 'Inconclusive sensor data' :
             'Stationary/indoor pattern detected'
  };
}

/**
 * Signal 2: Weather Consensus Engine
 * Cross-references multiple weather data sources
 */
function checkWeatherConsensus(zone, weatherData) {
  if (!weatherData) {
    return { score: 50, details: 'Weather data unavailable for consensus' };
  }

  const sources = weatherData.sources || [];
  const confirmCount = sources.filter(s => s.confirms).length;
  const total = sources.length || 1;
  const consensusRatio = confirmCount / total;

  let score;
  if (consensusRatio >= 0.75) score = 95;
  else if (consensusRatio >= 0.5) score = 70;
  else if (consensusRatio >= 0.25) score = 40;
  else score = 10;

  return {
    score,
    details: `${confirmCount}/${total} weather sources confirm severe conditions (consensus: ${Math.round(consensusRatio * 100)}%)`
  };
}

/**
 * Signal 3: Network Fingerprinting
 * Verifies cell tower and WiFi consistency with claimed location
 */
function analyzeNetworkData(networkData, claimedZone) {
  if (!networkData) {
    return { score: 55, details: 'Network data unavailable — limited verification' };
  }

  let score = 70;

  if (networkData.cellTowerMatch) score += 20;
  else score -= 30;

  if (networkData.wifiIsOutdoor) score += 10;
  if (networkData.homeWifiDetected) score -= 25;

  return {
    score: Math.max(0, Math.min(100, score)),
    details: score > 70 ? `Cell tower IDs match ${claimedZone} zone` :
             score > 40 ? 'Partial network match' :
             'Network fingerprint mismatch — possible location spoofing'
  };
}

/**
 * Signal 4: Platform Activity Correlation
 * Checks if worker was actively delivering before disruption
 */
function checkPlatformActivity(platformData) {
  if (!platformData) {
    return { score: 60, details: 'Platform activity data unavailable' };
  }

  let score = 50;

  if (platformData.wasLoggedIn) score += 15;
  if (platformData.lastDeliveryWithinHour) score += 20;
  if (platformData.platformSuspendedZone) score += 15;
  if (!platformData.activeInLast6Hours) score -= 20;

  return {
    score: Math.max(0, Math.min(100, score)),
    details: score > 70 ? 'Worker was actively delivering before disruption' :
             score > 40 ? 'Limited delivery activity before event' :
             'No recent delivery activity — suspicious'
  };
}

/**
 * Signal 5: Crowd Intelligence
 * Detects coordinated/syndicate claim patterns
 */
function analyzeCrowdPatterns(zone, timestamp) {
  // In production: query recent claims in same zone within time window
  // For demo: simulate varying levels of worker consensus
  const simulatedClaimsInWindow = Math.floor(Math.random() * 30);
  
  let score;
  let status;

  if (simulatedClaimsInWindow >= 8 && simulatedClaimsInWindow <= 18) {
    // POWERFUL CONSENSUS: Multiple workers in the same zone are affected
    score = 95;
    status = 'HIGH CONSENSUS';
  } else if (simulatedClaimsInWindow > 18) {
    // SYNDICATE ANOMALY: Too many claims too fast (Statistical Outlier) 
    score = 30;
    status = 'SYNDICATE ANOMALY';
  } else if (simulatedClaimsInWindow >= 3) {
    // MODERATE CONSENSUS
    score = 75;
    status = 'MODERATE CONSENSUS';
  } else {
    // ISOLATED CLAIM: Low crowd verification
    score = 50;
    status = 'ISOLATED';
  }

  return {
    score,
    consensusLevel: status,
    details: `${simulatedClaimsInWindow} claims in zone ${zone} within 30-min window (Consensus Level: ${status})`
  };
}

/**
 * Detect potential syndicate rings
 * Returns flagged groups
 */
function detectSyndicateRings(claimsInWindow) {
  const rings = [];

  // Group by temporal proximity (within 10 minutes)
  // Group by shared network identifiers
  // Flag if >= 5 workers with >= 2 shared identifiers

  // Simulated detection for demo
  if (claimsInWindow.length > 15) {
    rings.push({
      type: 'temporal_cluster',
      workers: Math.floor(claimsInWindow.length * 0.4),
      confidence: 'HIGH',
      details: 'Abnormal claim clustering detected'
    });
  }

  return rings;
}

module.exports = { verifyClaimMLBV, detectSyndicateRings };
