const { isPointInPolygon } = require('../../utils/geoUtils');

function calculateCrimeScore(sampledPoints, safetyZones = []) {
  if (!sampledPoints || sampledPoints.length === 0) {
    return { score: 75, status: 'No reported crime hotspots' };
  }

  const crimeHotspots = safetyZones.filter((z) => z.type === 'crime_hotspot');
  if (crimeHotspots.length === 0) {
    return { score: 85, status: 'Low crime historical index' };
  }

  let incidentWeightSum = 0;

  sampledPoints.forEach((pt) => {
    const pointGeo = [pt[1], pt[0]];
    for (const z of crimeHotspots) {
      if (z.location && z.location.coordinates) {
        const poly = z.location.coordinates[0] || z.location.coordinates;
        if (Array.isArray(poly) && isPointInPolygon(pointGeo, poly)) {
          const mult = z.severity === 'high' ? 3 : z.severity === 'medium' ? 2 : 1;
          incidentWeightSum += mult;
          break;
        }
      }
    }
  });

  const penalty = (incidentWeightSum / sampledPoints.length) * 40;
  let score = Math.max(20, Math.round(90 - penalty));
  score = Math.min(100, score);

  let status = 'Low crime index';
  if (score < 50) status = 'Passes through known crime hotspot';
  else if (score < 75) status = 'Minor crime incidents in vicinity';

  return { score, status };
}

module.exports = calculateCrimeScore;
