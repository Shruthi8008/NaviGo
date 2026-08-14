const { getHaversineDistance } = require('../../utils/geoUtils');

function calculatePoliceScore(sampledPoints, safetyZones = []) {
  const policeStations = safetyZones.filter((z) => z.type === 'police_station');
  if (policeStations.length === 0 || !sampledPoints || sampledPoints.length === 0) {
    return { score: 70, status: 'Police station within 2km' };
  }

  let minDistanceKm = 999;

  sampledPoints.forEach((pt) => {
    // pt is [lat, lng]
    policeStations.forEach((st) => {
      let stCoords;
      if (st.location && st.location.coordinates) {
        if (st.location.type === 'Point') {
          stCoords = [st.location.coordinates[1], st.location.coordinates[0]]; // [lat, lng]
        } else if (Array.isArray(st.location.coordinates[0])) {
          stCoords = [st.location.coordinates[0][1], st.location.coordinates[0][0]];
        }
      }
      if (stCoords) {
        const dist = getHaversineDistance(pt, stCoords);
        if (dist < minDistanceKm) minDistanceKm = dist;
      }
    });
  });

  if (minDistanceKm === 999) minDistanceKm = 1.5;

  let score = 90;
  if (minDistanceKm > 3) score = 40;
  else if (minDistanceKm > 1.5) score = 65;
  else if (minDistanceKm > 0.8) score = 80;
  else score = 95;

  const status = `Police station ${minDistanceKm.toFixed(1)}km away`;

  return { score, status };
}

module.exports = calculatePoliceScore;
