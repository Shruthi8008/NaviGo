import { getScoreColor, getScoreLabel, getScoreBadgeClass } from '../utils/safetyCalculator';

export function useSafetyScore(score) {
  return {
    color: getScoreColor(score),
    label: getScoreLabel(score),
    badgeClass: getScoreBadgeClass(score),
  };
}
