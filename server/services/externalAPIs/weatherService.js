async function getWeatherSafetyCondition(lat, lng) {
  return { condition: 'Clear', visibilityKm: 10, safetyMultiplier: 1.0 };
}

module.exports = { getWeatherSafetyCondition };
