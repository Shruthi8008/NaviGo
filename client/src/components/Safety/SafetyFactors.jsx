import React from 'react';
import { getScoreColor } from '../../utils/safetyCalculator';

export default function SafetyFactors({ factors }) {
  if (!factors) return null;

  const factorConfig = [
    { key: 'lighting', label: 'Lighting', icon: '🔦' },
    { key: 'cctv', label: 'CCTV Coverage', icon: '📹' },
    { key: 'police', label: 'Police Nearby', icon: '👮' },
    { key: 'crime', label: 'Crime History', icon: '🚨' },
    { key: 'accident', label: 'Accident Zone', icon: '⚠️' },
    { key: 'traffic', label: 'Traffic Level', icon: '🚗' },
    { key: 'community', label: 'Community Avg', icon: '⭐' },
  ];

  return (
    <div className="space-y-2 pt-1 border-t border-white/10">
      <div className="text-[11px] font-bold text-[#9898B0] uppercase tracking-wider mb-2">
        Safety Factor Breakdown
      </div>
      {factorConfig.map((item) => {
        const factorData = factors[item.key] || { score: 75, status: 'Normal' };
        const color = getScoreColor(factorData.score);

        return (
          <div key={item.key} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center space-x-1.5 font-medium text-white">
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </span>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] text-[#9898B0]">{factorData.status}</span>
                <span className="font-extrabold text-xs" style={{ color }}>
                  {factorData.score}/100
                </span>
              </div>
            </div>

            {/* Progress Bar Container */}
            <div className="w-full h-1.5 bg-[#1A1A2E] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full progress-bar-fill"
                style={{ width: `${factorData.score}%`, backgroundColor: color }}
              ></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
