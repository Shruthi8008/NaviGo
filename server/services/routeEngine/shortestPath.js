function selectShortestPath(routesWithScore) {
  if (!routesWithScore || routesWithScore.length === 0) return null;
  return routesWithScore.reduce((min, curr) => (curr.distanceKm < min.distanceKm ? curr : min), routesWithScore[0]);
}

module.exports = selectShortestPath;
