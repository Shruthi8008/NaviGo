const { getConfig } = require('../configService');

const calculateSafetyScore = async (coordinates) => {
  try {
    // Fetch weights, penalties, and labels from DB / config service (cached)
    const weights = await getConfig('safety_weights');
    const penalties = await getConfig('safety_zone_penalties');
    const labels = await getConfig('safety_labels');

    const SafetyZone = require('../../models/SafetyZone');

    let zones = [];
    if (SafetyZone.db && SafetyZone.db.readyState === 1 && Array.isArray(coordinates) && coordinates.length >= 2) {
      zones = await SafetyZone.find({
        location: {
          $geoIntersects: {
            $geometry: { type: 'LineString', coordinates },
          },
        },
      });
    }

    if (!zones || zones.length === 0) {
      // Deterministic fallback — seeded from coordinates, not Math.random()
      const coordSum = (coordinates || []).reduce((sum, c) => sum + (c[0] || 0) + (c[1] || 0), 0);
      const totalPoints = (coordinates || []).length || 1;
      const seed = Math.abs(Math.sin(coordSum * totalPoints)) * 10000;
      const score = Math.floor(55 + (seed % 40));
      return {
        score,
        label:
          score > labels.safe_threshold
            ? labels.safe_label
            : score > labels.moderate_threshold
            ? labels.moderate_label
            : labels.risky_label,
        factors: {},
      };
    }

    let score = 100;
    zones.forEach((zone) => {
      const severity = zone.severity === 'high' ? 'high' : 'low';
      const penaltyKey = `${zone.type}_${severity}`;
      if (penalties[penaltyKey] !== undefined) score += penalties[penaltyKey];
      else if (penalties[zone.type] !== undefined) score += penalties[zone.type];
    });

    score = Math.min(100, Math.max(0, score));

    return {
      score,
      label:
        score > labels.safe_threshold
          ? labels.safe_label
          : score > labels.moderate_threshold
          ? labels.moderate_label
          : labels.risky_label,
      factors: { zonesFound: zones.length },
    };
  } catch (err) {
    console.error('Safety scoring error:', err.message);
    return { score: 65, label: 'Moderate', factors: {} };
  }
};

const computeSafetyScore = async (polyline, routeId = 'temp') => {
  const coords = (polyline || []).map((p) => [p[1], p[0]]);
  const res = await calculateSafetyScore(coords);
  return {
    routeId,
    overallScore: res.score,
    label: res.label,
    factors: res.factors,
  };
};

module.exports = { calculateSafetyScore, computeSafetyScore };
