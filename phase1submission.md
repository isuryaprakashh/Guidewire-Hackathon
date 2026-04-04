# Project Title
**GigShield AI**

## About the Project
**GigShield AI** is an AI-powered parametric insurance platform designed to protect India's food delivery gig workers (Zomato/Swiggy) from income loss caused by uncontrollable external disruptions — extreme weather, floods, severe pollution, curfews, and strikes. Coverage is structured on a weekly basis, with zero-touch automated claims and instant payouts.

*"When the storm hits, your paycheck shouldn't."*

## Inspiration
India has **7.7 million+ gig workers** in the delivery economy who are fully dependent on daily earnings with no employer-provided safety net. When external disruptions strike, such as heavy rainfall, extreme heat (45°C+), or severe pollution, platforms often suspend operations. As a result, workers lose 20-30% of their monthly income with zero protection. Traditional insurance products fail them because they require manual claims, strict monthly/annual premiums, and don't cover "loss of daily wages due to weather." This severe gap in financial protection inspired us to create a safety net tailored specifically for gig workers.

## What it does
**GigShield AI** provides three breakthrough innovations:
1. **Zero-Touch Parametric Claims:** No forms or calls. When our AI detects a qualifying disruption in your zone, claims are automatically triggered and paid out.
2. **Multi-Layer Behavioral Verification (MLBV):** A proprietary anti-fraud system that uses device sensor fusion, weather consensus engines, crowd intelligence, and progressive trust scoring to distinguish genuine claims from spoofed ones.
3. **Hyper-Local Micro-Zone Risk Scoring:** Risk is scored at the ward/pincode level using historical disruption data to create fairer, personalized weekly premiums using ML models like XGBoost.

## How we built it
We architected a full-stack solution with a mobile-first approach. 
The client side was built using **React 18** and **Vite**, styled with **Tailwind CSS v3** to provide a sleek, performant interface. 
The backend is driven by **Node.js** and **Express**, ensuring fast API development, with data stored securely in **MongoDB Atlas**. 
We implemented Role-Based Access Control (RBAC) securely using **JWT** and **bcrypt**.
For the parametric triggers, we integrated the system with the **OpenWeatherMap API** to fetch real-time weather and alerts. The payment gateway flow is mocked using **Razorpay**. 
Mathematical modeling for the **Dynamic Premium Calculation Engine** is based on:

$$ \text{Weekly Premium} = \text{Base Rate} \times \text{Zone Risk Multiplier} \times \text{Persona Factor} \times (1 - \text{Trust Discount}) $$

We utilized **XGBoost** for premium calculations and designed an LSTM Neural Network architecture to predict the likelihood of disruption events for upcoming weeks. 

## Challenges we ran into
The biggest challenge was developing a robust **Adversarial Defense & Anti-Spoofing Strategy**. We recognized that a coordinated syndicate of delivery workers could use GPS spoofing apps to fake their location in Red Alert weather zones. Relying on simple GPS location data was inherently untrustable. To overcome this, we designed the **Multi-Layer Behavioral Verification (MLBV)** architecture, a complex 5-signal verification consensus system that cross-references:
1. Device Sensor Fusion (Accelerometer + Gyroscope)
2. Weather Consensus Engine
3. Network Fingerprinting (Cell towers + WiFi)
4. Platform Activity Correlation
5. Crowd Intelligence & Syndicate Detection

Balancing strict fraud prevention with a graceful degradable UX (so honest workers aren't penalized for bad networks) was a major technical and design hurdle.

## Accomplishments that we're proud of
In this hackathon, we successfully delivered:
- **Fully Functional Auth & Dashboards:** A modern React frontend with role-based routing for Workers and Admins.
- **Live Backend API:** Deployed on Render with MongoDB Atlas, effectively managing users, policies, and claims.
- **Live API Integrations:** Real-time fetches to OpenWeatherMap to simulate parametric trigger logic.
- **Dynamic Premium Logic:** The underlying math accurately scales premiums based on zone risk factors and user Trust Scores.
- **Frictionless Checkout:** A completed mock payment checkout flow tailored for gig workers.

## What we learned
We gained deep insights into the actuarial challenges of micro-insurance and the plight of the gig economy. We learned how to weave complex fraud-detection logic natively into a seamless user experience, and how to combine multiple external data streams (weather APIs, hardware sensors, and simulated platform activity) to build a unified truth consensus. Moreover, engineering an ML-driven pricing model taught us the importance of balancing affordability for the worker with the sustainability of an insurance pool.

## What's next for GigShield AI
In the upcoming phases, we plan to:
- fully integrate our **Advanced fraud detection (MLBV system)**.
- implement **Automated parametric trigger evaluations** running on cron jobs.
- enhance the **Worker dashboard** to show protected earnings and real-time alerts.
- build a comprehensive **Admin dashboard** detailing loss ratios and visual analytics.
- expand our parametric APIs to ingest AQI (pollution levels) and traffic disruption endpoints.

## Built With
React, Vite, Tailwind CSS, Node.js, Express, MongoDB Atlas, JWT, XGBoost, LSTM, OpenWeatherMap API, Razorpay, Vercel, Render
