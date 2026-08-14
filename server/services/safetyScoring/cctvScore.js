const { isPointInPolygon } = require('../../utils/geoUtils');

function calculateCctvScore(sampledPoints, safetyZones = []) {
  if (!sampledPoints || sampledPoints.length === 0) {
    return { score: 70, status: 'Moderate camera coverage' };
  }

  const cctvZones = safetyZones.filter((z) => z.type === 'cctv_covered');
  if (cctvZones.length === 0) {
    return { score: 75, status: 'Standard municipal CCTV presence' };
  }

  let coveredCount = 0;
  sampledPoints.forEach((pt) => {
    const pointGeo = [pt[1], pt[0]];
    for (const z of cctvZones) {
      if (z.location && z.location.coordinates) {
        const poly = z.location.coordinates[0] || z.location.coordinates;
        if (Array.isArray(poly) && isPointInPolygon(pointGeo, poly)) {
          coveredCount++;
          break;
        }
      }
    }
  });

  const ratio = coveredCount / sampledPoints.length;
  let score = Math.round(50 + ratio * 50);
  score = Math.min(100, Math.max(30, score));

  let status = 'High CCTV surveillance';
  if (score < 60) status = 'Limited CCTV coverage';
  else if (score < 80) status = 'Good camera density along route';

  return { score, status };
}

module.exports = calculateCctvScore;
