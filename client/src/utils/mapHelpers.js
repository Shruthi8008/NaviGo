export function calculateBounds(polylines = []) {
  let minLat = 90, maxLat = -90, minLng = 180, maxLng = -180;

  polylines.forEach((polyline) => {
    if (Array.isArray(polyline)) {
      polyline.forEach((pt) => {
        const [lat, lng] = pt;
        if (lat < minLat) minLat = lat;
        if (lat > maxLat) maxLat = lat;
        if (lng < minLng) minLng = lng;
        if (lng > maxLng) maxLng = lng;
      });
    }
  });

  if (minLat === 90) return null;
  return [[minLat - 0.005, minLng - 0.005], [maxLat + 0.005, maxLng + 0.005]];
}
