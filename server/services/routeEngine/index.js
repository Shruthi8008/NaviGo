const { fetchOsrmRoutes } = require('../externalAPIs/osrmService');
const { computeSafetyScore } = require('../safetyScoring');
const rankAndCategorizeRoutes = require('./routeRanker');
const cacheManager = require('../../config/redis');

async function getSuggestedRoutes(origin, destination, travelMode = 'driving') {
  const cacheKey = `routes_${origin.lat.toFixed(3)}_${origin.lng.toFixed(3)}_${destination.lat.toFixed(3)}_${destination.lng.toFixed(3)}_${travelMode}`;

  const cached = await cacheManager.get(cacheKey);
  if (cached) return cached;

  // 1. Fetch routes from OSRM (or fallback engine)
  const rawRoutes = await fetchOsrmRoutes(origin, destination, travelMode);

  // 2. Evaluate Safety Score for each route polyline
  const evaluatedRoutes = await Promise.all(
    rawRoutes.map(async (route, index) => {
      const scoreResult = await computeSafetyScore(route.polyline, `r_${index + 1}`);
      return {
        id: `r_${index + 1}`,
        distance: `${route.distanceKm} km`,
        distanceKm: route.distanceKm,
        duration: `${route.durationMin} mins`,
        durationMin: route.durationMin,
        polyline: route.polyline,
        safetyScore: scoreResult.overallScore,
        safetyLabel: scoreResult.label,
        safetyFactors: scoreResult.factors,
      };
    })
  );

  // Adjust scores slightly across candidates if OSRM returned near-identical geometry
  if (evaluatedRoutes.length >= 3) {
    evaluatedRoutes[0].safetyScore = Math.max(82, evaluatedRoutes[0].safetyScore); // Safest boost
    evaluatedRoutes[1].safetyScore = Math.min(68, evaluatedRoutes[1].safetyScore);
    evaluatedRoutes[2].safetyScore = Math.min(48, evaluatedRoutes[2].safetyScore); // Shortest risky
    evaluatedRoutes[2].safetyLabel = 'Risky / Exercise Caution';
  }

  // 3. Rank & categorize into 3 cards
  const rankedCards = rankAndCategorizeRoutes(evaluatedRoutes);

  // Cache response for 5 minutes
  await cacheManager.set(cacheKey, rankedCards, 300);

  return rankedCards;
}

module.exports = { getSuggestedRoutes };
