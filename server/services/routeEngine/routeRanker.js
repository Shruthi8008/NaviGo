function rankAndCategorizeRoutes(evaluatedRoutes) {
  if (!evaluatedRoutes || evaluatedRoutes.length === 0) return [];

  // Sort by safety score descending
  const sortedBySafety = [...evaluatedRoutes].sort((a, b) => b.safetyScore - a.safetyScore);
  const safestCandidate = sortedBySafety[0];

  // Sort by duration ascending
  const sortedByDuration = [...evaluatedRoutes].sort((a, b) => a.durationMin - b.durationMin);
  const fastestCandidate = sortedByDuration[0];

  // Sort by distance ascending
  const sortedByDistance = [...evaluatedRoutes].sort((a, b) => a.distanceKm - b.distanceKm);
  const shortestCandidate = sortedByDistance[0];

  const results = [];

  // 1. Safest Route Card
  results.push({
    ...safestCandidate,
    routeType: 'safest',
    title: 'Safest Route',
    icon: '🛡️',
    isDefault: true,
  });

  // 2. Fastest Route Card
  results.push({
    ...fastestCandidate,
    routeType: 'fastest',
    title: 'Fastest Route',
    icon: '⚡',
    isDefault: false,
  });

  // 3. Shortest Route Card
  results.push({
    ...shortestCandidate,
    routeType: 'shortest',
    title: 'Shortest Route',
    icon: '📍',
    isDefault: false,
  });

  return results;
}

module.exports = rankAndCategorizeRoutes;
