/**
 * Policy exclusions evaluator.
 * For the hackathon MVP we treat triggerType/category strings as the source of truth.
 */

const EXCLUDED_RISKS = [
  {
    risk: 'war',
    keywords: ['war', 'armed conflict', 'warfare', 'battle', 'conflict'],
  },
  {
    risk: 'terrorism',
    keywords: ['terrorism', 'terrorist', 'terrorist attack', 'extremism', 'bombing'],
  },
  {
    risk: 'pandemic',
    keywords: ['pandemic', 'epidemic', 'outbreak', 'infectious disease', 'public health emergency'],
  },
  {
    risk: 'nuclear',
    keywords: ['nuclear', 'radiation', 'radioactive', 'reactor', 'nuclear accident'],
  },
];

function normalizeText(value) {
  return (value ?? '').toString().toLowerCase().trim();
}

/**
 * @param {object} params
 * @param {string} [params.triggerType]
 * @param {string} [params.trigger]
 * @param {string} [params.riskType]
 * @param {string} [params.category]
 */
function evaluatePolicyExclusions({ triggerType, trigger, riskType, category } = {}) {
  const haystack = [triggerType, trigger, riskType, category].filter(Boolean).map(normalizeText).join(' | ');
  if (!haystack) {
    return { excluded: false };
  }

  for (const rule of EXCLUDED_RISKS) {
    for (const keyword of rule.keywords) {
      if (haystack.includes(normalizeText(keyword))) {
        return {
          excluded: true,
          exclusionRisk: rule.risk,
          matchedKeyword: keyword,
          exclusionReason: `Policy exclusion: claims for ${rule.risk} are not covered.`,
        };
      }
    }
  }

  return { excluded: false };
}

module.exports = { evaluatePolicyExclusions };

