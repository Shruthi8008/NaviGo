import React from 'react';
import { SAFETY_COLORS } from '../../constants/appConfig';

export default function SafetyBadge({ label = 'Safe', score = 85 }) {
  const color = SAFETY_COLORS[label] || SAFETY_COLORS.Moderate || '#F39C12';
  return (
    <span
      style={{ backgroundColor: color }}
      className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-white text-xs font-bold shadow-sm"
    >
      <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
      <span>{label}</span>
    </span>
  );
}
