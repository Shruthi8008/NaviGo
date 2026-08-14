/**
  * Geo utilities for distance calculation and polyline sampling
  */

// Calculate Haversine distance between two [lng, lat] or (lat, lng) pairs in kilometers
function getHaversineDistance(coords1, coords2) {
  const [lng1, lat1] = Array.isArray(coords1) ? coords1 : [coords1.lng, coords1.lat];
  const [lng2, lat2] = Array.isArray(coords2) ? coords2 : [coords2.lng, coords2.lat];

  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Sample points along a route polyline (array of [lat, lng] or [lng, lat])
function samplePolylinePoints(coordinates, step = 5) {
  if (!coordinates || coordinates.length === 0) return [];
  const points = [];
  for (let i = 0; i < coordinates.length; i += step) {
    points.push(coordinates[i]);
  }
  // Ensure last point is included
  if ((coordinates.length - 1) % step !== 0) {
    points.push(coordinates[coordinates.length - 1]);
  }
  return points;
}

// Check if point [lng, lat] is inside polygon [[lng, lat], ...]
function isPointInPolygon(point, polygon) {
  const [x, y] = point;
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i][0], yi = polygon[i][1];
    const xj = polygon[j][0], yj = polygon[j][1];

    const intersect = ((yi > y) !== (yj > y)) && (x < ((xj - xi) * (y - yi)) / (yj - yi) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

module.exports = {
  getHaversineDistance,
  samplePolylinePoints,
  isPointInPolygon,
};
