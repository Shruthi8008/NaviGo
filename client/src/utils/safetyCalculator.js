export function getScoreColor(score) {
  if (score >= 80) return '#2ECC71'; // Green
  if (score >= 60) return '#F39C12'; // Amber
  return '#E74C3C'; // Red
}

export function getScoreLabel(score) {
  if (score >= 80) return 'Safe';
  if (score >= 60) return 'Moderately Safe';
  return 'Risky / Exercise Caution';
}

export function getScoreBadgeClass(score) {
  if (score >= 80) return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
  if (score >= 60) return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
  return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
}
