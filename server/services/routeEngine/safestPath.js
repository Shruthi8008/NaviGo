function selectSafestPath(routesWithScore) {
  if (!routesWithScore || routesWithScore.length === 0) return null;
  return routesWithScore.reduce((max, curr) => (curr.safetyScore > max.safetyScore ? curr : max), routesWithScore[0]);
}

module.exports = selectSafestPath;
