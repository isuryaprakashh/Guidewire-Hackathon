require('dotenv').config();
const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');
const Policy = require('./models/Policy');
const Claim = require('./models/Claim');
const PayoutTransaction = require('./models/PayoutTransaction');
const Razorpay = require('razorpay');
const crypto = require('crypto');
const { calculatePremium, getZoneRiskProfile, getAllZones } = require('./services/premiumEngine');
const { getWeatherForZone, getForecast, checkTriggers, TRIGGERS } = require('./services/weatherService');
const { analyzeClaimFraudExplainable, toStoredFraudDetails } = require('./services/explainableAI');
const { evaluatePolicyExclusions } = require('./services/policyExclusions');
const { evaluateUnderwriting } = require('./services/underwritingService');
const { getPortfolioMetrics } = require('./services/actuarialService');
const { calculatePayout, processPayoutAndRecord } = require('./services/payoutService');
const { simulateExtremeScenario } = require('./services/simulationService');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// JWT helper
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

// Auth middleware
const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ success: false, message: 'No token provided' });
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) return res.status(401).json({ success: false, message: 'User not found' });
    next();
  } catch (error) {
    res.status(401).json({ success: false, message: 'Invalid token' });
  }
};

// ============================================
// AUTH ROUTES
// ============================================
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, phone, platform, zone, pincode, upiId, avgDailyEarning } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }

    // Calculate risk profile
    const riskProfile = getZoneRiskProfile(zone);
    const premium = calculatePremium({ zone, platform, trustScore: 50, avgDailyEarning: avgDailyEarning || 1000 });

    // Create user in MongoDB
    const user = await User.create({
      name,
      email,
      password: password || 'gigshield2026',
      phone: phone || '',
      platform,
      zone,
      pincode: pincode || '',
      upiId: upiId || '',
      avgDailyEarning: avgDailyEarning || 1000,
      trustScore: 50,
      riskProfile: {
        zoneRisk: riskProfile.risk,
        riskLabel: riskProfile.label,
        factors: riskProfile.factors
      },
    });

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: 'Worker registered successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        platform: user.platform,
        zone: user.zone,
        pincode: user.pincode,
        upiId: user.upiId,
        avgDailyEarning: user.avgDailyEarning,
        trustScore: user.trustScore,
        riskProfile: user.riskProfile,
        createdAt: user.createdAt,
      },
      premium,
    });
  } catch (error) {
    console.error('Register error:', error.message);
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ success: false, message: 'Invalid email or password' });

    const isMatch = await user.matchPassword(password);
    if (!isMatch) return res.status(401).json({ success: false, message: 'Invalid email or password' });

    const riskProfile = getZoneRiskProfile(user.zone);
    const premium = calculatePremium({ zone: user.zone, platform: user.platform, trustScore: user.trustScore, avgDailyEarning: user.avgDailyEarning });

    const activePolicy = await Policy.findOne({ userId: user._id, status: 'active' }).sort({ createdAt: -1 });

    const token = generateToken(user._id);
    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        platform: user.platform,
        zone: user.zone,
        avgDailyEarning: user.avgDailyEarning,
        trustScore: user.trustScore,
        riskProfile: user.riskProfile,
        totalEarningsProtected: user.totalEarningsProtected,
        currentPremium: user.currentPremium,
      },
      premium,
      activePolicy: !!activePolicy,
      policyDetails: activePolicy
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get current user profile
app.get('/api/auth/me', authMiddleware, async (req, res) => {
  const premium = calculatePremium({ zone: req.user.zone, platform: req.user.platform, trustScore: req.user.trustScore, avgDailyEarning: req.user.avgDailyEarning });
  const activePolicy = await Policy.findOne({ userId: req.user._id, status: 'active' }).sort({ createdAt: -1 });
  res.json({ success: true, user: req.user, premium, activePolicy: !!activePolicy, policyDetails: activePolicy });
});

// ============================================
// PAYMENT & SUBSCRIPTION ROUTES (Razorpay)
// ============================================

// 1. Create a Weekly Subscription (Fallback to Order for Hackathon Demo)
app.post('/api/payment/create-subscription', authMiddleware, async (req, res) => {
  try {
    // 🚨 SECURITY FIX: Calculate premium on the server, never trust the client
    const premiumData = calculatePremium({
      zone: req.user.zone, 
      platform: req.user.platform, 
      trustScore: req.user.trustScore, 
      avgDailyEarning: req.user.avgDailyEarning,
      workerTier: req.user.workerTier,
    });
    const amount = premiumData.weeklyPremium;

    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      return res.json({ 
        success: true, 
        order: { id: 'sub_mock_' + Date.now() },
        mock: true 
      });
    }

    const instance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    // NOTE: Razorpay Subscriptions API requires manual RBI approval and is disabled by default 
    // on new test accounts (throws 404). For this Hackathon demo, we will create a standard 
    // One-Time Order but treat it as the initial payment of a Subscription in our DB.
    
    const options = {
      amount: Math.round(amount * 100), // in paise
      currency: "INR",
      receipt: "sub_setup_" + Date.now(),
    };

    const order = await instance.orders.create(options);
    res.json({ 
      success: true, 
      order,
      key_id: process.env.RAZORPAY_KEY_ID 
    });
  } catch (error) {
    console.error('Razorpay API Error:', error);
    res.status(500).json({ success: false, message: error?.error?.description || error.message || 'Payment initiation failed' });
  }
});

// 2. Verify Subscription / Order
app.post('/api/payment/verify', authMiddleware, async (req, res) => {
  try {
    // razorpay_subscription_id will be undefined here because we used orders fallback
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, mock } = req.body;
    
    // Calculate the actual values for this user
    const weeklyCoverage = req.user.avgDailyEarning * 5;
    const premiumData = calculatePremium({
      zone: req.user.zone, 
      platform: req.user.platform, 
      trustScore: req.user.trustScore, 
      avgDailyEarning: req.user.avgDailyEarning,
      workerTier: req.user.workerTier,
    });
    
    const activateUserPolicy = async () => {
      req.user.totalEarningsProtected = (req.user.totalEarningsProtected || 0) + weeklyCoverage;
      req.user.currentPremium = premiumData.weeklyPremium;
      req.user.autoRenew = true;
      req.user.subscriptionId = razorpay_order_id || 'mock_sub_123';
      await req.user.save();
      
      // Create Database Policy Record
      const weekStart = new Date();
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekEnd.getDate() + 7);
      
      await Policy.create({
        userId: req.user._id,
        weekStart,
        weekEnd,
        premium: premiumData.weeklyPremium,
        coverage: weeklyCoverage,
        status: 'active',
        autoRenew: true
      });
    };

    // Actuarial safety check: restrict new policies if portfolio loss ratio > 85%
    const metrics = await getPortfolioMetrics();
    if (metrics.lossRatio > 85) {
      return res.status(403).json({
        success: false,
        message: 'New enrolments are temporarily restricted due to high loss ratio. Please try again later.',
      });
    }

    if (mock) {
      await activateUserPolicy();
      return res.json({ success: true, message: 'Mock subscription verified' });
    }

    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest('hex');
      
    if (expectedSignature === razorpay_signature) {
      await activateUserPolicy();
      res.json({ success: true, message: 'Subscription active successfully' });
    } else {
      res.status(400).json({ success: false, message: 'Invalid payment signature' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// 3. Webhook Listener (Auto-renewal & Halts)
app.post('/api/payment/webhook', express.raw({type: 'application/json'}), async (req, res) => {
  try {
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET || 'gigshield_webhook_secret';
    const signature = req.headers['x-razorpay-signature'];
    
    // Verify Webhook Signature
    const expectedSignature = crypto.createHmac('sha256', secret).update(JSON.stringify(req.body)).digest('hex');
    if (expectedSignature !== signature) {
      return res.status(400).json({ success: false, message: 'Invalid webhook signature' });
    }

    const event = req.body.event;
    const payload = req.body.payload;

    if (event === 'subscription.charged') {
      // Auto-renew triggered
      const subId = payload.subscription.entity.id;
      const user = await User.findOne({ subscriptionId: subId });
      if (user) {
        // Extend policy by 1 week
        const weeklyCoverage = (user.avgDailyEarning || 1000) * 5;
        user.totalEarningsProtected += weeklyCoverage; 
        await user.save();
        
        const premiumData = calculatePremium({
          zone: user.zone, 
          platform: user.platform, 
          trustScore: user.trustScore, 
          avgDailyEarning: user.avgDailyEarning
        });

        const weekStart = new Date();
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekEnd.getDate() + 7);
        await Policy.create({
          userId: user._id,
          weekStart,
          weekEnd,
          premium: premiumData.weeklyPremium,
          coverage: weeklyCoverage,
          status: 'active',
          autoRenew: true
        });

        console.log(`[Webhook] Auto-renewed policy for user ${user._id}`);
      }
    } else if (event === 'subscription.halted' || event === 'subscription.cancelled') {
        // Payment failed or user cancelled
        const subId = payload.subscription.entity.id;
        const user = await User.findOne({ subscriptionId: subId });
        if (user) {
          user.autoRenew = false;
          await user.save();
          await Policy.updateMany({ userId: user._id, status: 'active' }, { $set: { status: 'expired' } });
          console.log(`[Webhook] Subscription halted for user ${user._id}`);
        }
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Webhook Error:', error);
    res.status(500).json({ success: false });
  }
});

// 4. Proration Logic (Upgrade Coverage Mid-Week)
app.post('/api/payment/upgrade-coverage', authMiddleware, async (req, res) => {
  try {
    const { newPremiumAmount, daysRemaining } = req.body;
    // Calculate difference based on actual recorded premium instead of hardcoded 129
    const activePolicy = await Policy.findOne({ userId: req.user._id, status: 'active' }).sort({ createdAt: -1 });
    const currentPremium = req.user.currentPremium || (activePolicy ? activePolicy.premium : 0);
    const premiumDifference = newPremiumAmount - currentPremium;
    
    if (premiumDifference <= 0) {
      return res.json({ success: true, message: 'No upgrade needed' });
    }

    // Proration: Only charge for the remaining days of the week
    const proratedAmount = Math.ceil(premiumDifference * (daysRemaining / 7));

    // Here we would create an "Add-on" charge in Razorpay or a one-time order
    // instance.invoices.create({ type: 'charge', subscription_id: req.user.subscriptionId, amount: proratedAmount * 100 })

    res.json({ 
      success: true, 
      message: 'Prorated upgrade calculated',
      proratedAmountToPay: proratedAmount,
      daysRemaining
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================================
// PREMIUM ROUTES
// ============================================
app.post('/api/premium/calculate', (req, res) => {
  const { zone, platform, trustScore, avgDailyEarning, workerTier } = req.body;
  const result = calculatePremium({ zone, platform, trustScore, avgDailyEarning, workerTier });
  res.json({ success: true, ...result });
});

app.get('/api/premium/zones', (req, res) => {
  res.json({ success: true, zones: getAllZones() });
});

// ============================================
// WEATHER ROUTES
// ============================================
app.get('/api/weather/:zone', async (req, res) => {
  try {
    const weather = await getWeatherForZone(req.params.zone);
    const { firedTriggers, disruptionScore } = checkTriggers(weather);
    res.json({ success: true, weather: { ...weather, disruptionScore }, activeTriggers: firedTriggers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/weather/:zone/forecast', async (req, res) => {
  try {
    const forecast = await getForecast(req.params.zone);
    res.json({ success: true, forecast });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/triggers', (req, res) => {
  res.json({ success: true, triggers: TRIGGERS });
});

// ============================================
// CLAIMS ROUTES
// ============================================
app.post('/api/claims/trigger', authMiddleware, async (req, res) => {
  try {
  const { zone, triggerType, weatherData, trustScore, disruptionScore, triggerDays } = req.body;

  // Policy exclusions are evaluated before any fraud/MLBV scoring.
  // This keeps the rest of the claim flow focused on "eligible" claims.
  const exclusionEval = evaluatePolicyExclusions({
    triggerType,
    trigger: req.body.trigger,
    riskType: req.body.riskType,
    category: req.body.category,
  });

  if (exclusionEval.excluded) {
    const exclusionPayload = {
      processingNote: 'POLICY_EXCLUSION_RULE_ALREADY_APPLIED',
      exclusionType: exclusionEval.exclusionRisk,
      exclusionReasonFromPolicy: exclusionEval.exclusionReason,
      trigger: triggerType || null,
      triggerDetail: req.body.trigger ?? null,
      zone: zone || req.user?.zone || null,
      riskType: req.body.riskType ?? null,
      category: req.body.category ?? null,
      disruptionScore: disruptionScore ?? null,
      user: req.user
        ? {
            name: req.user.name,
            platform: req.user.platform,
            zone: req.user.zone,
            trustScore: req.user.trustScore,
            activeDaysLast30: req.user.activeDaysLast30,
            workerTier: req.user.workerTier,
          }
        : {},
    };

    const exclusionAi = await analyzeClaimFraudExplainable(exclusionPayload, { mode: 'exclusion' });
    const aiExplanation = exclusionAi.explanation;
    const confidenceScore = Math.round(
      Math.max(0, Math.min(1, exclusionAi.confidence)) * 100,
    );

    const claimView = {
      claimId: 'CLM-2026-' + String(Math.floor(Math.random() * 10000)).padStart(4, '0'),
      trigger: triggerType || 'Excluded risk',
      zone: zone || req.user?.zone || 'mumbai-andheri',
      amount: 0,
      action: 'excluded_policy',
      status: 'denied',
      disruptionScore: disruptionScore || 0,
      exclusionRisk: exclusionEval.exclusionRisk,
      statusReason: exclusionEval.exclusionReason,
      aiExplanation,
      confidenceScore,
      timeline: [
        { time: new Date(), event: `Policy exclusion matched: ${exclusionEval.exclusionRisk}`, type: 'deny' },
        { time: new Date(), event: `Claim rejected: ${exclusionEval.exclusionReason}`, type: 'deny' },
        { time: new Date(), event: 'AI explanation generated', type: 'info' },
      ],
      createdAt: new Date(),
    };

    console.log('[claim pipeline]', { stage: 'POLICY_EXCLUSION', outcome: 'REJECTED', exclusionType: exclusionEval.exclusionRisk });

    return res.json({
      success: true,
      status: 'REJECTED',
      stage: 'POLICY_EXCLUSION',
      reason: exclusionEval.exclusionReason,
      aiExplanation,
      confidenceScore,
      claim: claimView,
    });
  }

  // Underwriting & eligibility: ensure worker has an active policy and meets activity rules
  const activePolicy = await Policy.findOne({ userId: req.user._id, status: 'active' }).sort({ createdAt: -1 });
  if (!activePolicy) {
    return res.status(403).json({ success: false, message: 'No active weekly policy for this worker.' });
  }

  const uwResult = evaluateUnderwriting(req.user);
  if (!uwResult.eligible) {
    return res.status(403).json({
      success: false,
      message: 'Underwriting rules not satisfied for claim.',
      reasons: uwResult.reasons,
    });
  }

  const effectiveTrust = trustScore ?? req.user.trustScore ?? 50;
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const claimsSubmittedLast30Days = await Claim.countDocuments({
    userId: req.user._id,
    createdAt: { $gte: thirtyDaysAgo },
  });

  const payoutPreview = calculatePayout({
    avgDailyEarning: req.user.avgDailyEarning,
    triggerDays,
  });

  const weatherConsensusSources = [
    { name: 'OpenWeatherMap', confirms: true },
    { name: 'IMD', confirms: true },
    { name: 'Weather Station', confirms: Math.random() > 0.2 },
    { name: 'Crowd Reports', confirms: Math.random() > 0.3 },
  ];

  const claimPayload = {
    zone: zone || req.user.zone,
    triggerType: triggerType || 'Disruption Score > 75',
    projectedPayout: {
      amount: payoutPreview.amount,
      perDay: payoutPreview.perDay,
      triggerDays: payoutPreview.days,
    },
    claimTiming: {
      submittedAt: new Date().toISOString(),
      localHour: new Date().getHours(),
    },
    frequency: {
      claimsSubmittedLast30Days,
    },
    trustAndDisruption: {
      trustScore: effectiveTrust,
      disruptionScore: disruptionScore ?? null,
    },
    userBehavior: {
      platform: req.user.platform,
      activeDaysLast30: req.user.activeDaysLast30,
      workerTier: req.user.workerTier,
      typicalShiftStartHour: req.user.typicalShiftStartHour,
      typicalShiftEndHour: req.user.typicalShiftEndHour,
      isActiveGigWorker: req.user.isActiveGigWorker,
      avgDailyEarning: req.user.avgDailyEarning,
    },
    deviceAndNetwork: {
      sensorData: req.body.sensorData || null,
      networkData: req.body.networkData || { cellTowerMatch: true, wifiIsOutdoor: true },
      platformActivity: req.body.platformData || {
        wasLoggedIn: true,
        lastDeliveryWithinHour: true,
        platformSuspendedZone: true,
      },
    },
    weatherConsensus: { sources: weatherConsensusSources },
  };

  const aiFraudResult = await analyzeClaimFraudExplainable(claimPayload);
  const fraudDetails = toStoredFraudDetails(aiFraudResult);

  if (aiFraudResult.fraud) {
    const claimDoc = await Claim.create({
      claimId: 'CLM-2026-' + String(Math.floor(Math.random() * 10000)).padStart(4, '0'),
      userId: req.user._id,
      policyId: activePolicy._id,
      trigger: { type: triggerType || 'Disruption Score > 75' },
      zone: zone || req.user.zone,
      amount: 0,
      status: 'rejected',
      confidenceScore: Math.round(Math.max(0, Math.min(1, aiFraudResult.confidence)) * 100),
      fraudDetails,
      statusReason: 'Automated explainable fraud assessment flagged this claim.',
      timeline: [
        {
          time: new Date(),
          event: `Trigger detected: ${triggerType || 'Disruption'} in ${zone || req.user.zone}`,
          type: 'trigger',
        },
        { time: new Date(), event: 'Gemini explainable fraud check — elevated risk', type: 'flag' },
        { time: new Date(), event: 'Claim rejected at FRAUD_CHECK stage', type: 'deny' },
      ],
    });

    const claimView = {
      claimId: claimDoc.claimId,
      status: claimDoc.status,
      confidenceScore: claimDoc.confidenceScore,
      zone: claimDoc.zone,
      trigger: claimDoc.trigger.type,
      amount: claimDoc.amount,
      timeline: claimDoc.timeline,
      fraudDetails: claimDoc.fraudDetails,
      statusReason: claimDoc.statusReason,
    };

    console.log('[claim pipeline]', { claimId: claimDoc.claimId, stage: 'FRAUD_CHECK', outcome: 'REJECTED' });

    return res.json({
      success: true,
      status: 'REJECTED',
      stage: 'FRAUD_CHECK',
      reason: claimDoc.statusReason,
      fraudDetails: claimDoc.fraudDetails,
      claim: claimView,
    });
  }

  let finalConfidence = Math.round(Math.max(0, Math.min(1, aiFraudResult.confidence)) * 100);
  let trustBonus = 0;
  if (effectiveTrust > 70) {
    trustBonus = 15;
    finalConfidence = Math.min(finalConfidence + trustBonus, 99);
  } else if (effectiveTrust < 30) {
    finalConfidence -= 20;
  }
  finalConfidence = Math.max(0, Math.min(100, finalConfidence));

  const status = finalConfidence >= 80 ? 'approved' : finalConfidence >= 40 ? 'review' : 'denied';

  const claimDoc = await Claim.create({
    claimId: 'CLM-2026-' + String(Math.floor(Math.random() * 10000)).padStart(4, '0'),
    userId: req.user._id,
    policyId: activePolicy._id,
    trigger: { type: triggerType || 'Disruption Score > 75' },
    zone: zone || req.user.zone,
    amount: 0,
    status,
    confidenceScore: finalConfidence,
    fraudDetails,
    timeline: [
      {
        time: new Date(),
        event: `Trigger detected: ${triggerType || 'Disruption'} in ${zone || req.user.zone}`,
        type: 'trigger',
      },
      { time: new Date(), event: 'Gemini explainable fraud check — no fraud indicators', type: 'verify' },
      ...(trustBonus > 0 ? [{ time: new Date(), event: 'High Trust Score (+15% confidence boost)', type: 'verify' }] : []),
      {
        time: new Date(),
        event: `Settlement confidence: ${finalConfidence}/100 — ${status}`,
        type: status === 'approved' ? 'approve' : status === 'review' ? 'review' : 'deny',
      },
    ],
  });

  let payoutInfo = null;
  let transaction = null;

  if (status === 'approved') {
    // Payout calculation & mock settlement
    const payoutCalc = calculatePayout({
      avgDailyEarning: req.user.avgDailyEarning,
      triggerDays,
    });

    claimDoc.amount = payoutCalc.amount;
    claimDoc.status = 'paid';
    claimDoc.timeline.push({
      time: new Date(),
      event: `Payout of ₹${payoutCalc.amount} initiated (${payoutCalc.days} day(s) × ₹${payoutCalc.perDay}/day)`,
      type: 'payout',
    });
    await claimDoc.save();

    transaction = await processPayoutAndRecord({
      user: req.user,
      policy: activePolicy,
      claim: claimDoc,
      payoutAmount: payoutCalc.amount,
      perDay: payoutCalc.perDay,
      triggerDays: payoutCalc.days,
      method: 'UPI',
    });

    payoutInfo = {
      amount: payoutCalc.amount,
      perDay: payoutCalc.perDay,
      triggerDays: payoutCalc.days,
      method: transaction.method,
      reference: transaction.channelRef,
    };
  }

  const claimView = {
    claimId: claimDoc.claimId,
    status: claimDoc.status,
    confidenceScore: claimDoc.confidenceScore,
    zone: claimDoc.zone,
    trigger: claimDoc.trigger.type,
    amount: claimDoc.amount,
    timeline: claimDoc.timeline,
    payout: payoutInfo,
    fraudDetails: claimDoc.fraudDetails,
  };

  const apiStatus =
    claimDoc.status === 'paid'
      ? 'PAID'
      : claimDoc.status.toUpperCase();
  const pipelineStage = claimDoc.status === 'paid' ? 'PAYOUT' : 'SETTLEMENT';
  const reasonOut =
    claimDoc.status === 'paid' ? null : claimDoc.fraudDetails?.explanation ?? null;

  console.log('[claim pipeline]', {
    claimId: claimDoc.claimId,
    stage: pipelineStage,
    outcome: apiStatus,
  });

  res.json({
    success: true,
    status: apiStatus,
    stage: pipelineStage,
    reason: reasonOut,
    fraudDetails: claimDoc.fraudDetails,
    claim: claimView,
  });
} catch (error) {
  console.error('Claim trigger error:', error);
  res.status(500).json({ success: false, message: error.message });
}
});

app.get('/api/claims/history', (req, res) => {
  // Demo claims history
  const claims = [
    {
      claimId: 'CLM-2026-0847', date: '2026-03-19', trigger: 'Heavy Rainfall', zone: 'Andheri, Mumbai',
      status: 'approved', amount: 600, confidenceScore: 94
    },
    {
      claimId: 'CLM-2026-0791', date: '2026-03-12', trigger: 'Severe AQI', zone: 'Andheri, Mumbai',
      status: 'approved', amount: 480, confidenceScore: 87
    },
    {
      claimId: 'CLM-2026-0756', date: '2026-03-06', trigger: 'Flooding', zone: 'Andheri, Mumbai',
      status: 'review', amount: 840, confidenceScore: 62
    },
    {
      claimId: 'CLM-2026-0698', date: '2026-02-28', trigger: 'GPS Anomaly', zone: 'Andheri, Mumbai',
      status: 'denied', amount: 0, confidenceScore: 15
    },
  ];

  res.json({ success: true, claims, totalPaid: 1920, totalClaims: 4, autoApproveRate: 75 });
});

// Admin middleware
const adminMiddleware = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ success: false, message: 'Not authorized as an admin' });
  }
};

// ============================================
// ANALYTICS ROUTES (Admin)
// ============================================
app.get('/api/analytics/overview', authMiddleware, adminMiddleware, (req, res) => {
  res.json({
    success: true,
    activePolicies: 2847,
    totalPremiums: 489000,
    totalPayouts: 159000,
    avgLossRatio: 32.4,
    fraudCasesCaught: 18,
    activeWorkers: 2847,
    weeklyTrend: [
      { week: 'W1', premiums: 45000, payouts: 12000 },
      { week: 'W2', premiums: 52000, payouts: 8000 },
      { week: 'W3', premiums: 58000, payouts: 34000 },
      { week: 'W4', premiums: 61000, payouts: 15000 },
      { week: 'W5', premiums: 64000, payouts: 42000 },
      { week: 'W6', premiums: 67000, payouts: 18000 },
      { week: 'W7', premiums: 70000, payouts: 9000 },
      { week: 'W8', premiums: 72000, payouts: 21000 },
    ],
    claimsByZone: [
      { zone: 'Andheri', claims: 156, approved: 142, denied: 14 },
      { zone: 'Bandra', claims: 98, approved: 89, denied: 9 },
      { zone: 'Gurugram', claims: 134, approved: 118, denied: 16 },
      { zone: 'Connaught Place', claims: 87, approved: 79, denied: 8 },
      { zone: 'Koramangala', claims: 45, approved: 43, denied: 2 },
      { zone: 'T. Nagar', claims: 67, approved: 61, denied: 6 },
    ],
    fraudBreakdown: {
      genuine: 532, flagged: 43, confirmed: 18, appealsOverturned: 7
    }
  });
});

app.get('/api/analytics/predictions', authMiddleware, adminMiddleware, (req, res) => {
  res.json({
    success: true,
    predictions: [
      { zone: 'Mumbai — West', event: 'Heavy Rainfall', probability: 89, impact: 32000, date: 'Tomorrow' },
      { zone: 'Delhi NCR', event: 'AQI > 400', probability: 72, impact: 18000, date: 'Thu-Fri' },
      { zone: 'Chennai', event: 'Cyclone Watch', probability: 34, impact: 45000, date: 'Next week' },
    ]
  });
});

// Extreme scenario simulation (e.g., 14-day rain, AQI spike)
app.post('/api/analytics/simulate', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { type, avgDailyEarning, exposedWorkers } = req.body;
    const result = await simulateExtremeScenario({
      type: type || '14_day_continuous_rain',
      avgDailyEarning: avgDailyEarning || 1000,
      exposedWorkers: exposedWorkers || 1000,
    });
    res.json({ success: true, ...result });
  } catch (error) {
    console.error('Simulation error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================================
// HEALTH CHECK
// ============================================
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'GigShield AI API',
    version: '1.0.0',
    timestamp: new Date()
  });
});

app.get('/', (req, res) => {
  res.json({
    name: 'GigShield AI API',
    description: 'AI-Powered Parametric Insurance for Gig Workers',
    version: '1.0.0',
    endpoints: {
      auth: ['/api/auth/register (POST)', '/api/auth/login (POST)'],
      premium: ['/api/premium/calculate (POST)', '/api/premium/zones (GET)'],
      weather: ['/api/weather/:zone (GET)', '/api/weather/:zone/forecast (GET)', '/api/triggers (GET)'],
      claims: ['/api/claims/trigger (POST)', '/api/claims/history (GET)'],
      analytics: ['/api/analytics/overview (GET)', '/api/analytics/predictions (GET)'],
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🛡️  GigShield AI Server running on port ${PORT}`);
  console.log(`📡 API: http://localhost:${PORT}`);
  console.log(`❤️  Health: http://localhost:${PORT}/api/health\n`);
});
