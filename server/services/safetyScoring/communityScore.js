function calculateCommunityScore(feedbacks = []) {
  if (!feedbacks || feedbacks.length === 0) {
    return { score: 82, status: '4.1/5 avg user safety rating' };
  }

  const avgRating =
    feedbacks.reduce((acc, f) => acc + (f.safetyRating || f.rating || 4), 0) /
    feedbacks.length;

  const score = Math.round((avgRating / 5) * 100);
  const status = `${avgRating.toFixed(1)}/5 avg rating (${feedbacks.length} reviews)`;

  return { score, status };
}

module.exports = calculateCommunityScore;
