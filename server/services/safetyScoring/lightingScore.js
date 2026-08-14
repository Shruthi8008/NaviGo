const { isPointInPolygon } = require('../../utils/geoUtils');

function calculateLightingScore(sampledPoints, safetyZones = []) {
  if (!sampledPoints || sampledPoints.length === 0) {
    return { score: 75, status: 'Average street lighting' };
  }

  const darkZones = safetyZones.filter((z) => z.type === 'no_lighting');
  if (darkZones.length === 0) {
    return { score: 85, status: 'Well-lit street network' };
  }

  let darkOverlapCount = 0;
  sampledPoints.forEach((pt) => {
    // pt is [lat, lng]
    const pointGeo = [pt[1], pt[0]]; // [lng, lat]
    for (const z of darkZones) {
      if (z.location && z.location.coordinates) {
        const poly = z.location.coordinates[0] || z.location.coordinates;
        if (Array.isArray(poly) && isPointInPolygon(pointGeo, poly)) {
          darkOverlapCount++;
          break;
        }
      }
    }
  });

  const darkRatio = darkOverlapCount / sampledPoints.length;
  let score = Math.max(10, Math.round((1 - darkRatio * 1.5) * 100));
  score = Math.min(100, score);

  let status = 'Well-lit route';
  if (score < 50) status = 'Poor lighting in several stretches';
  else if (score < 75) status = 'Moderate lighting coverage';

  return { score, status };
}

module.exports = calculateLightingScore;
