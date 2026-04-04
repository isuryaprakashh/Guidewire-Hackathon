const { GoogleGenerativeAI } = require('@google/generative-ai');

const FALLBACK = {
  fraud: false,
  confidence: 0.5,
  reasons: ['Fallback: AI unavailable'],
  explanation: 'Default safe decision',
};

const EXCLUSION_EXPLAIN_FALLBACK = {
  fraud: false,
  confidence: 0.6,
  reasons: [
    'War-related events are classified as systemic risks',
    'Such risks impact large populations simultaneously',
    'Standard policies exclude these to maintain financial stability',
  ],
  explanation:
    'This claim has been rejected because war-related events are considered systemic risks that can impact a large number of policyholders at once. To ensure the sustainability of insurance systems and prevent large-scale financial losses, such events are typically excluded from standard coverage.',
};

const DEFAULT_MODEL = 'gemini-1.5-flash';

function getFallbackResult() {
  return { ...FALLBACK, reasons: [...FALLBACK.reasons] };
}

function getExclusionExplainFallback() {
  return {
    fraud: false,
    confidence: EXCLUSION_EXPLAIN_FALLBACK.confidence,
    reasons: [...EXCLUSION_EXPLAIN_FALLBACK.reasons],
    explanation: EXCLUSION_EXPLAIN_FALLBACK.explanation,
  };
}

/**
 * Remove markdown fences and surrounding prose; return text suitable for JSON extraction.
 */
function cleanGeminiText(raw) {
  if (raw == null) return '';
  let t = String(raw).trim();
  t = t.replace(/^\uFEFF/, '');
  const fenceMatch = t.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch) {
    return fenceMatch[1].trim();
  }
  t = t.replace(/^```(?:json)?\s*/i, '').replace(/\s*```\s*$/i, '').trim();
  return t;
}

/**
 * Extract a single top-level JSON object by brace matching (handles nested objects).
 */
function extractJsonObjectString(text) {
  const cleaned = cleanGeminiText(text);
  const start = cleaned.indexOf('{');
  if (start < 0) return null;

  let depth = 0;
  let inString = false;
  let escape = false;

  for (let i = start; i < cleaned.length; i++) {
    const c = cleaned[i];
    if (escape) {
      escape = false;
      continue;
    }
    if (c === '\\' && inString) {
      escape = true;
      continue;
    }
    if (c === '"') {
      inString = !inString;
      continue;
    }
    if (inString) continue;
    if (c === '{') depth += 1;
    else if (c === '}') {
      depth -= 1;
      if (depth === 0) {
        return cleaned.slice(start, i + 1);
      }
    }
  }

  return null;
}

/**
 * Log raw response, then parse JSON safely (handles text + JSON, fences, extra prose).
 */
function parseGeminiJsonResponse(rawText, contextLabel) {
  const rawForLog = rawText == null ? '(null/undefined)' : String(rawText);
  console.log(`[explainableAI] ${contextLabel} — Gemini raw response (before parse):\n`, rawForLog);

  try {
    const jsonStr = extractJsonObjectString(rawForLog);
    if (!jsonStr) {
      console.error(
        `[explainableAI] ${contextLabel} — No JSON object found after cleaning. Cleaned sample:`,
        cleanGeminiText(rawForLog).slice(0, 500),
      );
      return null;
    }

    const parsed = JSON.parse(jsonStr);
    return parsed;
  } catch (err) {
    console.error(`[explainableAI] ${contextLabel} — JSON.parse error:`, err?.message || err);
    console.error(`[explainableAI] ${contextLabel} — Full raw response was:\n`, rawForLog);
    return null;
  }
}

function normalizeFraudShape(obj) {
  if (!obj || typeof obj !== 'object') return null;

  let fraud = obj.fraud;
  if (typeof fraud === 'string') {
    fraud = fraud.toLowerCase() === 'true';
  }
  if (typeof fraud !== 'boolean') return null;

  let confidence = Number(obj.confidence);
  if (Number.isNaN(confidence)) return null;

  let reasons = obj.reasons;
  if (!Array.isArray(reasons)) return null;
  reasons = reasons.map((r) => String(r).trim()).filter((r) => r.length > 0);

  const explanation = String(obj.explanation ?? '').trim();
  if (!explanation) return null;

  return { fraud, confidence, reasons, explanation };
}

function isValidAnalysis(obj) {
  const n = normalizeFraudShape(obj);
  if (!n) return false;
  if (n.confidence < 0 || n.confidence > 1) return false;
  if (n.reasons.length < 2 || n.reasons.length > 4) return false;
  return true;
}

function buildPrompt(claimPayload) {
  return `You are an insurance claims fraud analyst for gig-worker weather/disruption micro-policies.

Analyze the claim using ONLY the JSON data below. Consider:
- Claim amount (projected payout) vs typical earnings and policy limits
- Claim frequency (how many claims this worker filed recently)
- Timing (time of day vs stated shift patterns, clustering, unusual latency)
- User behavior (trust score, platform activity, tier, active days, sensor/network signals)

Return your decision as JSON only (no markdown, no prose outside JSON) with this shape:
{"fraud":boolean,"confidence":number between 0 and 1,"reasons":array of 2 to 4 short strings,"explanation":one short paragraph}

Rules:
- "fraud" true only when evidence strongly suggests abuse, collusion, or synthetic claims; otherwise false.
- "confidence" is your confidence in the fraud assessment (0-1).
- "reasons" must have 2-4 items, each a clear bullet-style reason.
- Be conservative: prefer fraud false when evidence is thin.

CLAIM_DATA_JSON:
${JSON.stringify(claimPayload, null, 2)}`;
}

function buildExclusionExplainPrompt(claimPayload) {
  return `You are an insurance domain expert explaining policy exclusions to a gig worker.

The claim has already been rejected due to a policy exclusion (e.g., war, pandemic, terrorism).

Your job is ONLY to explain the reason clearly and professionally.

Return ONLY JSON in this format:
{
  "fraud": false,
  "confidence": number (0-1),
  "reasons": ["reason1", "reason2", "reason3"],
  "explanation": "clear, human-friendly explanation (3-4 lines)"
}

Guidelines:
- Be clear and user-friendly
- Explain WHY such risks are excluded
- Mention systemic risk and large-scale impact
- Avoid technical jargon
- Do not contradict the rejection

CLAIM_DATA_JSON:
${JSON.stringify(claimPayload, null, 2)}
`;
}

/**
 * Try JSON MIME type first; retry without it if the model/API rejects it (common with gemini-pro).
 */
async function generateContentRaw(genAI, modelName, prompt, temperature) {
  const attempts = [
    { label: 'json-mime', config: { temperature, responseMimeType: 'application/json' } },
    { label: 'plain', config: { temperature } },
  ];

  let lastErr;
  for (const { label, config } of attempts) {
    try {
      const model = genAI.getGenerativeModel({
        model: modelName,
        generationConfig: config,
      });
      const result = await model.generateContent(prompt);
      let text;
      try {
        text = result.response.text();
      } catch (textErr) {
        console.error(`[explainableAI] response.text() failed (${label}):`, textErr?.message || textErr);
        lastErr = textErr;
        continue;
      }
      console.log(`[explainableAI] generateContent succeeded (mode: ${label}, model: ${modelName})`);
      return text;
    } catch (err) {
      lastErr = err;
      console.warn(
        `[explainableAI] generateContent failed (mode: ${label}, model: ${modelName}):`,
        err?.message || err,
      );
    }
  }

  if (lastErr) {
    console.error('[explainableAI] All generateContent attempts failed:', lastErr?.message || lastErr);
  }
  return null;
}

async function callGeminiWithFraudSchema(prompt, temperature, contextLabel = 'fraud') {
  const apiKeyRaw = process.env.GEMINI_API_KEY;
  const apiKey = apiKeyRaw != null ? String(apiKeyRaw).trim() : '';

  if (!apiKey) {
    console.warn('[explainableAI] GEMINI_API_KEY is missing or empty after trim; cannot call Gemini.');
    return null;
  }

  const modelName =
    (process.env.GEMINI_MODEL && String(process.env.GEMINI_MODEL).trim()) || DEFAULT_MODEL;

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const rawText = await generateContentRaw(genAI, modelName, prompt, temperature);

    if (rawText == null || String(rawText).trim() === '') {
      console.error(`[explainableAI] ${contextLabel} — Empty or null text from Gemini after successful call.`);
      return null;
    }

    const parsed = parseGeminiJsonResponse(rawText, contextLabel);
    if (!parsed) {
      return null;
    }

    if (!isValidAnalysis(parsed)) {
      console.error(
        `[explainableAI] ${contextLabel} — Parsed JSON failed validation:`,
        JSON.stringify(parsed),
      );
      return null;
    }

    const n = normalizeFraudShape(parsed);
    return {
      fraud: n.fraud,
      confidence: n.confidence,
      reasons: n.reasons,
      explanation: n.explanation,
    };
  } catch (err) {
    console.error(`[explainableAI] ${contextLabel} — Unexpected error:`, err?.message || err);
    return null;
  }
}

/**
 * Gemini explainable analysis. Use options.mode === 'exclusion' for policy-exclusion explanation only (decision is rule-based).
 * @param {Record<string, unknown>} claimPayload
 * @param {{ mode?: 'exclusion' }} [options]
 * @returns {Promise<{ fraud: boolean, confidence: number, reasons: string[], explanation: string }>}
 */
async function analyzeClaimFraudExplainable(claimPayload, options = {}) {
  const exclusionMode = options.mode === 'exclusion';
  const prompt = exclusionMode
    ? buildExclusionExplainPrompt(claimPayload)
    : buildPrompt(claimPayload);
  const label = exclusionMode ? 'exclusion' : 'fraud';
  const parsed = await callGeminiWithFraudSchema(prompt, exclusionMode ? 0.3 : 0.2, label);

  if (!parsed) {
    return exclusionMode ? getExclusionExplainFallback() : getFallbackResult();
  }

  if (exclusionMode) {
    return {
      fraud: false,
      confidence: parsed.confidence,
      reasons: parsed.reasons,
      explanation: parsed.explanation,
    };
  }

  return parsed;
}

/** Alias for consumers that refer to "analyzeFraud". */
const analyzeFraud = analyzeClaimFraudExplainable;

function toStoredFraudDetails(analysis) {
  return {
    confidence: analysis.confidence,
    reasons: [...analysis.reasons],
    explanation: analysis.explanation,
  };
}

module.exports = {
  analyzeClaimFraudExplainable,
  analyzeFraud,
  toStoredFraudDetails,
  getFallbackResult,
  getExclusionExplainFallback,
};
