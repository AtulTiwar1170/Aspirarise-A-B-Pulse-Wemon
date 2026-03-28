const FeatureFlag = require('../models/FeatureFlag');
const { client: redis } = require('../config/redis');

/**
 * Evaluates a feature flag for a specific user based on attributes.
 * Uses Redis for caching if available.
 */
class EvaluationService {
  async getFlag(key, projectId) {
    // Try cache first
    const cacheKey = `flag:${projectId}:${key}`;
    const cachedFlag = await redis.get(cacheKey);
    if (cachedFlag) return JSON.parse(cachedFlag);

    const flag = await FeatureFlag.findOne({ key, projectId, status: { $ne: 'archived' } });
    if (flag) {
      await redis.set(cacheKey, JSON.stringify(flag), { EX: 300 }); // Cache for 5 mins
    }
    return flag;
  }

  evaluate(flag, context) {
    if (flag.status === 'paused') return this.getDefaultValue(flag);

    // 1. Check Rules (Targeting)
    for (const rule of flag.rules) {
      if (this.matchRule(rule, context)) {
        return flag.variants.find(v => v.name === rule.variant)?.value || this.getDefaultValue(flag);
      }
    }

    // 2. Rollout / Hashing for consistency
    return this.getRolloutVariant(flag, context.userId || context.anonymousId);
  }

  matchRule(rule, context) {
    const userValue = context[rule.attribute];
    if (!userValue) return false;

    switch (rule.operator) {
      case 'equals': return userValue === rule.value;
      case 'contains': return userValue.includes(rule.value);
      case 'greaterThan': return userValue > Number(rule.value);
      case 'lessThan': return userValue < Number(rule.value);
      default: return false;
    }
  }

  getRolloutVariant(flag, userId) {
    if (!userId) return this.getDefaultValue(flag);

    // Simple hash-based rollout
    let hash = 0;
    for (let i = 0; i < userId.length; i++) {
        hash = ((hash << 5) - hash) + userId.charCodeAt(i);
        hash |= 0;
    }
    const bucket = Math.abs(hash) % 100;

    let cumulativeRollout = 0;
    for (const variant of flag.variants) {
      cumulativeRollout += variant.rollout;
      if (bucket < cumulativeRollout) return variant.value;
    }

    return this.getDefaultValue(flag);
  }

  getDefaultValue(flag) {
    return flag.variants[0]?.value || false;
  }
}

module.exports = new EvaluationService();
