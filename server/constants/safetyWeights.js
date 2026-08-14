const SAFETY_WEIGHTS = {
  lighting: 0.20,   // Street lights along route
  cctv: 0.20,       // CCTV cameras density
  police: 0.15,     // Police station / patrol proximity
  crime: 0.20,      // Crime incidents in zone (inverted)
  accident: 0.10,   // Accident-prone areas (inverted)
  traffic: 0.05,    // High traffic = safer at night
  community: 0.10,  // Avg user rating for route segments
};

module.exports = {
  SAFETY_WEIGHTS,
};
