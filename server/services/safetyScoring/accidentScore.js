const { isPointInPolygon } = require('../../utils/geoUtils');

function calculateAccidentScore(sampledPoints, safetyZones = []) {
  if (!sampledPoints || sampledPoints.length === 0) {
    return { score: 80, status: 'No accident zones reported' };
  }

  const accidentZones = safetyZones.filter((z) => z.type === 'accident_zone');
  if (accidentZones.length === 0) {
    return { score: 90, status: 'Clear of accident blackspots' };
  }

  let overlapCount = 0;
  sampledPoints.forEach((pt) => {
    const pointGeo = [pt[1], pt[0]];
    for (const z of accidentZones) {
      if (z.location && z.location.coordinates) {
        const poly = z.location.coordinates[0] || z.location.coordinates;
        if (Array.isArray(poly) && isPointInPolygon(pointGeo, poly)) {
          overlapCount++;
          break;
        }
      }
    }
  });

  const penalty = (overlapCount / sampledPoints.length) * 50;
  let score = Math.max(30, Math.round(95 - penalty));

  let status = 'Clear of accident zones';
  if (score < 60) status = 'Passes high-accident zone';
  else if (score < 80) status = 'Caution near junction';

  return { score, status };
}

module.exports = calculateAccidentScore;
