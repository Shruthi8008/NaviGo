export function formatDistance(distanceKm) {
  if (!distanceKm) return '0 km';
  if (typeof distanceKm === 'string') return distanceKm;
  return `${distanceKm.toFixed(1)} km`;
}

export function formatTimeAgo(dateString) {
  if (!dateString) return 'recently';
  const date = new Date(dateString);
  const diffHours = Math.floor((Date.now() - date.getTime()) / (1000 * 3600));
  if (diffHours < 1) return 'Just now';
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
}
