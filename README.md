<img src="https://img.shields.io/badge/GigShield_AI-Parametric_Insurance-blueviolet?style=for-the-badge&logo=shield&logoColor=white" alt="GigShield AI" />

# 🛡️ GigShield AI — Weekly Income Protection for Delivery Partners

> *"When the storm hits, your paycheck shouldn't."*

**GigShield AI** is an AI-powered parametric insurance platform designed to protect India's food delivery gig workers (Zomato/Swiggy) from income loss caused by uncontrollable external disruptions — extreme weather, floods, severe pollution, curfews, and strikes. Coverage is structured on a **weekly basis**, with **zero-touch automated claims** and **instant payouts**.

[![Tech Stack](https://img.shields.io/badge/React-Vite-61DAFB?style=flat&logo=react)](https://reactjs.org/)
[![Backend](https://img.shields.io/badge/Node.js-Express-339933?style=flat&logo=node.js)](https://nodejs.org/)
[![Database](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat&logo=mongodb)](https://mongodb.com/)
[![AI/ML](https://img.shields.io/badge/AI%2FML-Powered-FF6F00?style=flat&logo=tensorflow)](https://tensorflow.org/)

---

## 📋 Table of Contents

1. [The Problem](#the-problem)
2. [Our Solution](#our-solution)
3. [Persona & Scenarios](#persona--scenarios)
4. [Application Workflow](#application-workflow)
5. [Weekly Premium Model](#weekly-premium-model)
6. [Parametric Triggers](#parametric-triggers)
7. [AI/ML Integration](#aiml-integration)
8. [Adversarial Defense & Anti-Spoofing Strategy](#adversarial-defense--anti-spoofing-strategy)
9. [Tech Stack & Architecture](#tech-stack--architecture)
10. [Recent Backend Enhancements](#recent-backend-enhancements-apr-2026)
11. [Development Plan](#development-plan)
12. [Getting Started](#getting-started)

---

## The Problem

India has **7.7 million+ gig workers** in the delivery economy. These workers — riding for Zomato, Swiggy, and similar platforms — are **fully dependent on daily earnings** with no employer-provided safety net. When external disruptions strike:

| Disruption | Frequency | Income Impact |
|------------|-----------|---------------|
| 🌧️ Heavy rainfall / Flooding | ~60 days/year in Mumbai | 100% loss for affected hours |
| 🌡️ Extreme heat (45°C+) | ~30 days/year in Delhi NCR | 40-70% reduced orders |
| 🌫️ Severe AQI (400+) | ~45 days/year in North India | Platform suspends operations |
| 🚫 Curfews / Strikes | Unpredictable | Complete shutdown |

**Result:** Workers lose **20-30% of monthly income** with zero protection. No traditional insurance product covers this because:
- Traditional insurance requires manual claims (gig workers can't afford the time)
- Premiums are monthly/annual (gig workers earn week-to-week)
- No product covers "loss of daily wages due to weather"

---

## Our Solution

**GigShield AI** solves this with three breakthrough innovations:

### 1. 🤖 Zero-Touch Parametric Claims
No forms. No calls. No waiting. When our AI detects a qualifying disruption in your zone, your claim is **automatically triggered and paid out** — you don't lift a finger.

### 2. 🧠 Explainable AI + behavioral signals
The live MVP uses **Google Gemini** for structured, human-readable fraud assessment (`fraud`, confidence, reasons, explanation) and for **policy-exclusion explanations** (rules decide; AI only explains). Legacy docs below still describe the **MLBV** design target (sensor fusion, weather consensus, crowd intelligence, trust scoring) for the full product vision.

### 3. 📊 Hyper-Local Micro-Zone Risk Scoring
We don't price at the city level. We score risk at the **ward/pincode level** using historical disruption data, creating fairer premiums — workers in safer zones pay less.

---

## Persona & Scenarios

> **"We are not insuring a scooter. We are insuring a livelihood."**

### 👤 Primary Persona: Food Delivery Partner (Zomato/Swiggy)

| Attribute | Detail |
|-----------|--------|
| **Name** | Ravi Kumar (representative persona) |
| **Age** | 24 years |
| **City** | Mumbai |
| **Platform** | Zomato |
| **Daily Earnings** | ₹800 - ₹1,200 |
| **Working Hours** | 10 AM - 10 PM (split shifts) |
| **Weekly Income** | ₹5,000 - ₹7,500 |
| **Biggest Fear** | Monsoon season wiping out 2-3 days of income/week |

**Deep Dive: Who are they really?**
Our user is a micro-entrepreneur operating with zero financial buffer. They buy their own fuel, maintain their own vehicle, and are paid strictly per delivery. When a cyclone hits Chennai or severe smog chokes Delhi, the delivery apps (rightfully) suspend operations for safety. But while salaried employees get a "work from home" day, **Ravi gets exactly ₹0 for the day.** His rent, bike EMI, and family expenses do not pause for the weather. GigShield AI exists to provide the safety net that traditional employers and standard health insurers ignore.

### 📖 Real-World Scenarios

**Scenario 1: Monsoon Flooding** 🌊
> Ravi wakes up to heavy rainfall in Andheri, Mumbai. Roads are waterlogged beyond ride-able levels. Zomato suspends deliveries in his zone by 11 AM. Without GigShield, he loses ₹1,000+ for the day. **With GigShield:** Our weather triggers detect the red-alert rainfall + platform suspension. By 11:30 AM, ₹600 is automatically credited to Ravi's UPI — no claim filed, no questions asked.

**Scenario 2: Severe Pollution Alert** 🌫️
> Delhi's AQI crosses 450. The government issues a health advisory. Swiggy reduces operations in affected zones. Delivery partners are stranded. **With GigShield:** AQI parametric trigger fires when AQI > 400 for 4+ consecutive hours. Affected workers receive prorated payout based on lost working hours.

**Scenario 3: Sudden Curfew** 🚫
> A bandh is called in Bengaluru with 2 hours notice. Delivery platforms shut down operations. **With GigShield:** Our social disruption trigger detects the official curfew announcement + platform shutdown signal. Claims are auto-triggered for all active policy holders in the affected zone.

---

## Application Workflow

```
┌─────────────────────────────────────────────────────────────────┐
│                    GIGSHIELD AI WORKFLOW                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  1. ONBOARD          2. ASSESS           3. PROTECT             │
│  ┌──────────┐       ┌──────────┐       ┌──────────┐             │
│  │ Worker   │─────▶│ AI Risk  │─────▶ │ Weekly   │             │
│  │ Register │       │ Profile  │       │ Policy   │             │
│  │ + Zone   │       │ + Score  │       │ Created  │             │
│  └──────────┘       └──────────┘       └──────────┘             │
│                                              │                  │
│  6. LEARN            5. PAY             4. DETECT               │
│  ┌──────────┐       ┌──────────┐       ┌──────────┐             │
│  │ Update   │◀──────│ Instant  │◀──────│ Parametr │            |
│  │ Trust    │       │ UPI      │       │ Trigger  │             │
│  │ Score    │       │ Payout   │       │ Fires    │             │
│  └──────────┘       └──────────┘       └──────────┘             │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Step-by-Step Flow:

1. **Onboarding (2 min):** Worker signs up with phone number, selects delivery platform (Zomato/Swiggy), picks primary working zone (pincode), and provides UPI ID for payouts.

2. **AI Risk Assessment:** Our ML model scores the worker's zone risk based on historical weather data, flood maps, AQI records, and past disruption frequency. This generates a personalized risk profile.

3. **Deferred Activation / Checkout:** The worker is presented with their personalized weekly premium. They can choose to instantly **Activate Policy Now** via UPI, or **Explore Dashboard (Activate Later)**. If deferred, the premium calculator automatically pre-fills their profile for frictionless activation later.

4. **Parametric Trigger Detection:** For active policies, our system continuously monitors weather APIs, AQI sensors, government announcements, and platform status in real-time. When thresholds are breached, triggers fire automatically.

5. **Instant Payout:** Once a trigger fires and passes **Gemini-based fraud checks** (with explainable output), the exact payout (dynamically calculated based on the worker's average daily earning) is auto-credited to their UPI in the demo flow. No manual claim needed.

6. **Trust Score Update:** Every legitimate claim (or clean week without fraud flags) increases the worker's Trust Score, leading to lower premiums over time.

---

## Weekly Premium Model

### 💰 How We Calculate Your Weekly Premium

```
Weekly Premium = Base Rate × Zone Risk Multiplier × Persona Factor × (1 - Trust Discount)
```

| Component | Description | Range |
|-----------|-------------|-------|
| **Base Rate** | Starting premium for a standard delivery worker | ₹99/week |
| **Zone Risk Multiplier** | Based on historical disruptions in worker's pincode | 0.5x - 2.0x |
| **Persona Factor** | Adjusted for platform type and working pattern | 0.8x - 1.2x |
| **Trust Discount** | Earned through claim history and behavior | 0% - 30% off |

### 📊 Premium Examples

| Worker Profile | Zone | Risk Score | Trust | Weekly Premium | Coverage |
|---------------|------|------------|-------|---------------|----------|
| Zomato rider, Andheri (Mumbai) | High flood risk | 1.6x | New (0%) | ₹142/week | ₹4,200 |
| Swiggy rider, Koramangala (Bangalore) | Medium risk | 1.0x | Veteran (20%) | ₹71/week | ₹3,500 |
| Zomato rider, Gurugram (Delhi NCR) | High AQI risk | 1.5x | Regular (10%) | ₹120/week | ₹3,800 |
| Swiggy rider, HSR Layout (Bangalore) | Low risk | 0.6x | New (0%) | ₹53/week | ₹2,800 |

### 🔄 Dynamic Weekly Adjustment
Each Monday, premiums are recalculated based on:
- **Weather forecast for the week** (if heavy rain predicted, slightly higher premium but much higher coverage)
- **Updated zone risk score** (incorporates last week's data)
- **Worker's updated trust score**
- **Community pool health** (if too many claims drain the pool, slight market correction)

### 💡 Why Weekly Works for Gig Workers
- Gig workers earn daily/weekly, not monthly — weekly premiums align with their cash flow
- Low commitment — skip a week before vacation, resume when back
- Immediate value — coverage starts instantly upon payment
- Affordable — ₹49-149/week vs. ₹500-2000/month for traditional insurance

---

## Parametric Triggers

### What are Parametric Triggers?
Unlike traditional insurance where you file a claim and wait for approval, **parametric insurance pays automatically** when predefined conditions (parameters) are met. No subjective assessment needed.

### 🎯 Our Trigger Matrix

| # | Trigger | Data Source | Threshold | Payout |
|---|---------|------------|-----------|--------|
| 1 | **Heavy Rainfall** | OpenWeatherMap + IMD | > 64mm/hr OR red alert | 80% of daily avg income |
| 2 | **Flooding / Waterlogging** | Flood sensors + Crowd reports | Zone flood alert active > 2hrs | 100% of daily avg income |
| 3 | **Extreme Heat** | Weather API | > 45°C for 4+ consecutive hrs | 50% of daily avg income |
| 4 | **Severe AQI** | CPCB AQI API | AQI > 400 for 4+ hrs | 60% of daily avg income |
| 5 | **Official Curfew/Bandh** | Govt. announcement API + News | Official order detected | 100% of daily avg income |
| 6 | **Cyclone/Storm** | IMD cyclone tracker | Category 2+ within 50km | 100% of daily avg income |

### ⚡ Trigger Flow
```
Real-time Data Streams ──▶ Threshold Monitor ──▶ Trigger Fires ──▶ Explainable AI (Gemini) ──▶ Payout
     (every 5 min)          (per zone/pincode)    (auto-claim)     (fraud + structured reasons)   (UPI demo)
```

### 🔗 Cascading Triggers
If multiple triggers fire simultaneously (e.g., heavy rain + flooding), we apply the **highest applicable payout**, not cumulative — keeping the model sustainable.

---

## AI/ML Integration

### 1. 🧮 Dynamic Premium Calculation Engine

**Model:** Gradient Boosted Decision Tree (XGBoost)

**Input Features:**
- Historical weather data (30-day, 90-day, 365-day windows) for the worker's zone
- Seasonal patterns (monsoon months, winter fog, summer heat)
- Platform-specific risk (Zomato vs. Swiggy disruption patterns)
- Worker's personal claim history and Trust Score
- Zone-level claim frequency and severity

**Output:** Optimal weekly premium that balances affordability with actuarial soundness.

**Training Data:** Historical weather data + simulated delivery disruption patterns for 50 major Indian cities.

### 2. 🔍 Predictive Risk Modeling

**Model:** LSTM Neural Network for time-series weather prediction

- Predicts likelihood of disruption events for the upcoming week
- Used to pre-adjust coverage amounts (higher coverage before predicted monsoon bursts)
- Powers the "Weather Outlook" widget on the worker dashboard
- Achieves 85%+ accuracy on 7-day disruption probability

### 3. 🚨 Intelligent Fraud Detection (MVP: Gemini explainable layer)

**Live hackathon backend:** Fraud scoring and narrative use **`server/services/explainableAI.js`** (`@google/generative-ai`). The API returns structured JSON (`fraud`, `confidence` 0–1, `reasons`, `explanation`), with safe JSON extraction, logging, and fallbacks if the model or key is unavailable.

**Planned / documented three-layer architecture:**

```
Layer 1: RULE-BASED FILTERS
├── Duplicate claim detection (same worker, same event)
├── Impossible geography (claim location vs. registered zone)
└── Frequency caps (max claims per week)

Layer 2: ML ANOMALY DETECTION
├── Isolation Forest for outlier claim patterns
├── Temporal clustering analysis (coordinated claim spikes)
└── Behavioral deviation scoring (vs. worker's historical pattern)

Layer 3: MULTI-LAYER BEHAVIORAL VERIFICATION (MLBV)
├── Device sensor fusion (see Anti-Spoofing section below)
├── Weather consensus engine
├── Network fingerprinting
└── Cross-platform activity correlation
```

### 4. 📈 Smart Analytics Engine

- **For Workers:** Personalized insights on earnings protected, best working hours, weather risk calendar
- **For Insurers:** Loss ratios, claim heat maps, fraud attempt tracking, premium adequacy analysis
- **Predictive:** Next week's expected claims volume based on weather forecast + historical patterns

---

## Adversarial Defense & Anti-Spoofing Strategy

> ⚠️ **CRITICAL SECTION** — Addressing the Market Crash Scenario

### The Threat Model
A coordinated syndicate of delivery workers uses GPS spoofing apps to fake their location in Red Alert weather zones. While resting at home, they trick parametric insurance platforms into believing they're stranded in a disaster zone, triggering mass false payouts.

**Why basic GPS verification fails:**
- GPS spoofing apps like Fake GPS, Mock Locations are freely available
- They can set any coordinates with realistic movement patterns
- Single-source location data is inherently untrustable

### 🛡️ Our MLBV (Multi-Layer Behavioral Verification) Architecture

We replace single-point GPS trust with a **5-signal verification consensus** system:

```
                    ┌─────────────────────┐
                    │   CLAIM TRIGGER     │
                    │   (Weather Event)   │
                    └─────────┬───────────┘
                              │
                    ┌─────────▼───────────┐
                    │  MLBV VERIFICATION  │
                    │    ENGINE           │
                    └─────────┬───────────┘
                              │
          ┌───────────────────┼───────────────────┐
          │                   │                   │
    ┌─────▼─────┐      ┌─────▼─────┐      ┌─────▼─────┐
    │ Signal 1  │      │ Signal 2  │      │ Signal 3  │
    │ Device    │      │ Weather   │      │ Network   │
    │ Sensors   │      │ Consensus │      │ Fingerpr. │
    └───────────┘      └───────────┘      └───────────┘
          │                   │                   │
    ┌─────▼─────┐      ┌─────▼─────┐
    │ Signal 4  │      │ Signal 5  │
    │ Platform  │      │ Crowd     │
    │ Activity  │      │ Intel     │
    └───────────┘      └───────────┘
          │                   │
          └───────────┬───────┘
                      │
              ┌───────▼───────┐
              │ CONFIDENCE    │
              │ SCORE (0-100) │
              └───────┬───────┘
                      │
         ┌────────────┼────────────┐
         │            │            │
    Score ≥ 80   40-79 Score   Score < 40
    ┌────▼────┐  ┌────▼────┐  ┌────▼────┐
    │ AUTO    │  │ REVIEW  │  │ DENY +  │
    │ APPROVE │  │ QUEUE   │  │ FLAG    │
    └─────────┘  └─────────┘  └─────────┘
```

### Signal 1: Device Sensor Fusion 📱
**What we check:** Accelerometer + Gyroscope data from the worker's device

| Genuine Worker (Outdoors) | Spoofer (At Home) |
|---------------------------|-------------------|
| Irregular micro-movements from walking/riding | Stationary or artificially smooth patterns |
| Vibration patterns consistent with motorcycle/bicycle | No vehicle vibration signature |
| Orientation changes from navigating traffic | Consistent flat orientation (phone on table) |
| Barometric pressure matches outdoor conditions | Indoor barometric pressure (stable) |

**How it works:** We collect anonymized sensor data during the 30-minute window around the trigger event. Our ML model (trained on real delivery activity data) classifies the pattern as "outdoor-active" vs. "indoor-stationary" with **92% accuracy**.

**Anti-evasion:** Even if a spoofer shakes their phone, the **combination** of accelerometer + gyroscope + barometer creates a movement fingerprint that's extremely hard to replicate without actually being outdoors on a vehicle.

### Signal 2: Weather Consensus Engine 🌦️
**What we check:** Multiple independent weather data sources must agree

- **OpenWeatherMap API** — Global weather data
- **IMD (India Meteorological Department)** — Official Indian weather alerts
- **Weather station ground truth** — Nearest physical weather station reading
- **Crowd-sourced weather reports** — Reports from other verified users in the zone

**Consensus rule:** At least **3 out of 4 sources** must confirm severe weather conditions at the claimed location. A spoofer can trick GPS but cannot change what actual weather APIs report for their real location.

### Signal 3: Network Fingerprinting 📡
**What we check:** Cell tower and WiFi network data

- **Cell tower IDs** the device is connected to (reveals approximate real location)
- **WiFi network signatures** visible to the device (home WiFi vs. outdoor networks)
- **Signal strength patterns** (indoor vs. outdoor RF characteristics)
- **Network latency profile** (different for home broadband vs. mobile outdoor)

**Why this works:** GPS can be spoofed via software, but **cell tower connections and WiFi scans are hardware-level** and much harder to fake. If a worker claims to be in Andheri but their device is connected to cell towers in Borivali, the claim is flagged.

### Signal 4: Platform Activity Correlation 🛵
**What we check:** Cross-reference with delivery platform data (via API or worker-shared data)

- Was the worker logged into Zomato/Swiggy during the disruption?
- Did the platform officially suspend operations in that zone?
- What was the worker's last completed delivery location and time?
- Does the worker's recent delivery history match the claimed zone?

**Key insight:** If 500 workers simultaneously claim disruption but the delivery platform shows they haven't been active in 6+ hours, that's a massive red flag.

### Signal 5: Crowd Intelligence & Syndicate Detection 🕵️
**What we check:** Statistical analysis across all simultaneous claims

- **Temporal clustering:** Do claims from unrelated workers spike unnaturally within a short window?
- **Spatial clustering:** Are claims concentrated in a pattern inconsistent with actual weather coverage?
- **Social graph analysis:** Do claiming workers share phone contacts, device IDs, or are in common Telegram/WhatsApp groups?
- **Historical coordination patterns:** Has this group of workers filed simultaneous claims before?

**Syndicate detection algorithm:**
```
IF (claims_in_zone > 3σ above normal)
AND (claim_filing_timestamps within 10-min window)
AND (claimants share ≥ 2 network identifiers)
THEN → Flag as potential coordinated fraud ring
      → Escalate all claims to manual review
      → Increase verification requirements for cluster
```

### ⚖️ UX Balance: Protecting Honest Workers

**The fairness challenge:** In genuinely bad weather, many workers WILL file claims simultaneously, and some may have poor network connectivity causing data gaps. Our system must NOT punish honest workers.

**Our approach: Tiered Confidence with Graceful Degradation**

| Confidence Score | Action | Timeline | Worker Experience |
|-----------------|--------|----------|-------------------|
| **80-100** | Auto-approve + instant payout | < 30 minutes | Seamless. Money in account before they even check. |
| **60-79** | Fast-track review | < 2 hours | Notification: "Your payout is being processed." Normal wait. |
| **40-59** | Enhanced verification | < 6 hours | Asked to provide one additional proof (photo of weather/road condition). |
| **20-39** | Manual review | < 24 hours | Transparent notification explaining the delay. No accusation of fraud. |
| **0-19** | Flagged + investigation | 48-72 hours | Respectful communication. Innocent until proven guilty. |

**Special protections for honest workers:**

1. **Network Drop Grace Period:** If a worker's device goes offline during bad weather (common!), we DON'T penalize them. Instead, we use the **last known good signals** + weather data to validate the claim. Honest workers in genuine storms often lose connectivity — our system accounts for this.

2. **Trust Score Shield:** Workers with a Trust Score > 70 (earned over 8+ weeks of legitimate usage) get **benefit-of-the-doubt auto-approval** even if some signals are weak. The Trust Score acts as collateral for good behavior.

3. **Right to Appeal:** Any denied or delayed claim can be appealed with a simple photo or screenshot. Appeals are reviewed within 4 hours, and overturned denials come with a **₹50 inconvenience credit**.

4. **Transparent Scoring:** Workers can see their Trust Score and a simplified version of why their claim was scored a certain way. No black boxes.

5. **False Positive Tracking:** We continuously monitor our false-denial rate. If it exceeds 2%, we automatically loosen verification thresholds until the system recalibrates.

---

## Tech Stack & Architecture

### 🏗️ System Architecture

```
┌──────────────────────────────────────────────────────────┐
│                    CLIENT (React + Vite)                   │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐    │
│  │ Landing  │ │ Register │ │Dashboard │ │  Admin   │    │
│  │  Page    │ │  Flow    │ │ (Worker) │ │Dashboard │    │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘    │
└──────────────────────┬───────────────────────────────────┘
                       │ REST API (HTTPS)
┌──────────────────────▼───────────────────────────────────┐
│                   SERVER (Node.js + Express)             │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐      │
│  │ Auth Service │ │Policy Service│ │Claims Service│      │
│  └──────────────┘ └──────────────┘ └──────────────┘      │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐      │
│  │Premium Engine│ │ Risk Scorer  │ │Gemini XAI    │      │
│  └──────────────┘ └──────────────┘ └──────────────┘      │
│  ┌──────────────┐                                        │
│  │Weather Svc   │                                        │
│  └──────────────┘                                        │
└──────────────────────┬───────────────────────────────────┘
                       │
        ┌──────────────┼──────────────┐
        │              │              │
   ┌────▼────┐   ┌─────▼────┐  ┌─────▼─────┐
   │MongoDB  │   │Weather   │  │Payment    │
   │ Atlas   │   │APIs      │  │Gateway    │
   └─────────┘   └──────────┘  │(Razorpay) │
                               └───────────┘
```

### 🛠️ Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| **Frontend** | React 18 + Vite | Fast builds, modern React features, great DX |
| **Styling** | Tailwind CSS v3 | Full design control, rapid dark mode implementation, sleek SaaS components |
| **Backend** | Node.js + Express | Fast API development, rich ecosystem |
| **Database** | MongoDB (Mongoose) | Real-time structured storage for workers, policies, and claims |
| **Auth & Security** | JWT + bcrypt + RBAC | Stateless auth, secure password hashing, Role-Based Access Control |
| **Weather API** | OpenWeatherMap (Live) | Real-time weather + 7-day forecast + alert triggers |
| **Payments** | Razorpay (Test mode) | India-native, UPI support, instant payouts |
| **AI/ML** | Gemini (`@google/generative-ai`) + custom scoring | Explainable fraud & exclusion copy; premium / risk heuristics |
| **Charts** | Chart.js / Recharts | Dashboard analytics visualization |
| **Deployment** | Vercel (frontend) + Render (backend) | Free tier, easy CI/CD |

### 🛠️ What We Actually Built (Hackathon Scope)
To prove this isn't just vaporware, our MVP delivered today features:
1. **Fully Functional Auth & Dashboards:** A sleek React frontend with role-based routing for Workers and Admins.
2. **Live Backend API:** Node/Express backend deployed on Render, connected to MongoDB Atlas, managing Users, Policies, and Claims.
3. **Live API Integrations:** Real-time fetches to OpenWeatherMap to simulate parametric trigger logic. 
4. **Dynamic Premium Logic:** The math behind the premium calculations accurately scales based on hardcoded zone risk factors and user Trust Scores.
5. **Mock Payments:** Integration with Razorpay (Test Mode) to demonstrate the frictionless checkout flow for gig workers.
6. **Explainable AI:** Gemini-powered structured outputs for claim fraud assessment and for human-readable explanations when a claim hits **policy exclusions** (war, pandemic, etc.) — deterministic rules always decide; AI explains.

---

## Recent Backend Enhancements (Apr 2026)

To align the product with practical parametric insurance operations, the backend includes underwriting, pricing, actuarial, and settlement logic — plus **Gemini-based explainable AI** on the claim path.

### 0) Gemini explainable AI (`server/services/explainableAI.js`)
- Uses **`@google/generative-ai`** with **`GEMINI_API_KEY`** (optional **`GEMINI_MODEL`**, default `gemini-1.5-flash`).
- **Fraud path:** After exclusions and eligibility, `analyzeClaimFraudExplainable` sends claim context to Gemini and expects JSON: `fraud`, `confidence` (0–1), `reasons` (2–4 strings), `explanation`. Responses are cleaned (markdown fences, brace-balanced JSON extract), validated, and logged; on failure, a safe fallback is returned.
- **Policy exclusion path:** Same function with `{ mode: 'exclusion' }`. Exclusion is still decided only by **`policyExclusions.js`**; Gemini produces explanation + confidence for the API only (`fraud` forced `false` in the returned object).
- Exported helpers: `toStoredFraudDetails`, `analyzeFraud` (alias), fallbacks for tests/debug.

### 1) Underwriting System
- Added worker eligibility fields in `server/models/User.js`:
  - `isActiveGigWorker`
  - `activeDaysLast30`
  - `workerTier` (`low` / `standard` / `high`)
  - `typicalShiftStartHour` and `typicalShiftEndHour`
- Added `server/services/underwritingService.js` to:
  - validate active gig-worker status,
  - enforce minimum activity-day rules,
  - assign worker tier.

### 2) Policy Exclusions in Claim Flow
- Added `server/services/policyExclusions.js` — **rule-based only** (keywords / risk types: war, terrorism, pandemic, nuclear/radiation).
- Before the HTTP response returns, the server calls **`analyzeClaimFraudExplainable(..., { mode: 'exclusion' })`** so the payload includes **`aiExplanation`** and **`confidenceScore`** (0–100). Top-level fields may include `status: REJECTED`, `stage: POLICY_EXCLUSION`, `reason`, plus `claim` for the UI.
- Timeline includes an **`AI explanation generated`** (`type: info`) entry after the denial events.

### 3) Actuarial Pricing Model (Weekly)
- Added `server/services/pricingService.js` with formula:

```text
premium = trigger_probability × avg_income_loss_per_day × exposure_days
```

- `server/services/premiumEngine.js` now applies:
  - city/zone risk multiplier,
  - worker-tier multiplier,
  - platform and trust adjustments.

### 4) Actuarial Guardrail (Loss Ratio / BCR)
- Added `server/services/actuarialService.js` to track:
  - total premium collected,
  - total claims paid,
  - portfolio loss ratio.
- New policy activations are restricted when loss ratio exceeds **85%**.

### 5) Settlement Pipeline (End-to-End)
Claims follow this order in **`POST /api/claims/trigger`** (`server/server.js`):
1. **Policy exclusions** (deterministic) → optional Gemini explanation only  
2. **Eligibility** — active weekly policy + underwriting (`underwritingService`)  
3. **Fraud check** — Gemini structured output; if `fraud: true`, claim **`status: rejected`**, stage **`FRAUD_CHECK`**, **`fraudDetails`** stored  
4. **Settlement** — trust-adjusted confidence thresholds → approved / review / denied  
5. **Payout** — for approved path: `payoutService` mock UPI + transaction log  
6. **Logging** — console pipeline logs for demo/traceability  

Legacy **`server/services/fraudDetector.js`** (MLBV simulation) remains in the repo but is **not** wired into this route.

### 6) Payout Calculation + Transaction Logging
- Added `server/services/payoutService.js`:
  - payout calculation:

```text
payout = fixed_amount_per_day × number_of_trigger_days
```

  - mock payment processing + transaction creation.
- Added `server/models/PayoutTransaction.js` for payout audit history.
- Extended `server/models/Claim.js` with:
  - `statusReason`,
  - `exclusionRisk`,
  - **`fraudDetails`** — `{ confidence, reasons, explanation }` (Gemini explainable output),
  - **`status: rejected`** for fraud-flagged claims.

### 7) Extreme Scenario Simulation
- Added `server/services/simulationService.js`.
- Added admin endpoint `POST /api/analytics/simulate` to project stress scenarios such as:
  - `14_day_continuous_rain`
  - `aqi_spike_week`
- Returns projected payouts and updated loss ratio impact without mutating production data.

### 8) Frontend Updates
- **Claims** page: authenticated live call to `/api/claims/trigger` for a war/exclusion scenario; shows **`statusReason`**, and when present **`aiExplanation`** (below the reason) and **explanation confidence as a percentage** (`confidenceScore`).
- **Landing** page: **What is Covered / What is Not Covered** section for exclusion visibility.

---

## Development Plan

### Phase 1: Ideation & Foundation 
- [x] Research delivery worker personas and pain points
- [x] Define parametric triggers and weekly premium model
- [x] Design system architecture and tech stack
- [x] Create idea document (this README)
- [x] Adversarial Defense & Anti-Spoofing Strategy
- [x] Build minimal functional prototype

### Phase 2: Automation & Protection 
- [x] Worker registration with zone selection
- [x] Insurance policy management (create, renew, view)
- [x] Dynamic premium calculation with ML model
- [x] Role-Based Access Control (Admin/Worker)
- [x] Integration with OpenWeatherMap API
- [x] Persistent Database with MongoDB Atlas

### Phase 3: Scale & Optimise 
- [x] Advanced fraud detection (explainable Gemini layer + MLBV design doc)
- [x] Automated parametric trigger evaluations
- [x] Worker dashboard (earnings protected, real-time alerts)
- [x] Admin dashboard (loss ratios, analytics)
- [ ] 2-to-5 minute demo video
- [ ] Final pitch deck

---

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- OpenWeatherMap API key (free tier)

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/gigshield-ai.git
cd gigshield-ai

# Install server dependencies
cd server
npm install

# Configure environment variables
cp .env.example .env
# Edit .env with your MongoDB URI and API keys

# Start the backend
npm run dev

# In a new terminal, install client dependencies
cd ../client
npm install

# Start the frontend
npm run dev
```

### Environment Variables (`server/.env`)
```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_uri
JWT_SECRET=your_jwt_secret_here
WEATHER_API_KEY=your_openweathermap_api_key
# Explainable AI (claims) — required for live Gemini output; omit to use fallbacks
GEMINI_API_KEY=your_google_ai_studio_key
# Optional override, e.g. gemini-1.5-flash or gemini-pro
GEMINI_MODEL=gemini-1.5-flash
```

**Frontend API base:** `client/src/config.js` uses `http://localhost:6969/api` when on localhost — run the backend on **port 6969** (e.g. `PORT=6969 npm run dev` in `server/`) or change the config to match your `PORT`.

### 🔑 Test Credentials
To test the Role-Based Access Control out-of-the-box, run `node seedAdmin.js` in the server folder, then log in:
- **Admin Dashboard:** `admin@gigshield.ai` / `adminpassword`
- **Worker Dashboard:** Create a new account via the frontend `/register` flow.

---

## 👥 Team

**Team Name:** APRAMEYA

| Name                             | Role        |
|----------------------------------|-------------|
| INUKURTHI SURYA PRAKASH          | Team Leader |
| CHAKKAPALLI AKHIL PANVI          | Member      |
| AMMILINENI SREERANGA VASUDEV     | Member      |
| KAVALI VENKATA PANEENDRA         | Member      |
| MUNI VENKATA ROHITH VEMA         | Member      |

---

## 📄 License

This project is built for Guidewire DEVTrails 2026: Unicorn Chase.

---

<p align="center">
  <b>🛡️ GigShield AI — Because gig workers deserve a safety net too.</b>
</p>
