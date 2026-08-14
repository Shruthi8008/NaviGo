function calculateTrafficScore(sampledPoints) {
  const currentHour = new Date().getHours();
  let score = 75;
  let status = 'Moderate traffic flow';

  // Night hours (9 PM - 5 AM): Higher traffic is safer (eyes on street)
  if (currentHour >= 21 || currentHour <= 5) {
    score = 70;
    status = 'Night hours — Moderate street activity';
  } else if (currentHour >= 7 && currentHour <= 10) {
    score = 85;
    status = 'Morning rush hour — High activity & safe crowd';
  } else if (currentHour >= 17 && currentHour <= 20) {
    score = 85;
    status = 'Evening peak — Well trafficked';
  }

  return { score, status };
}

module.exports = calculateTrafficScore;
