import React, { useState } from 'react';
import SafetyFactors from '../Safety/SafetyFactors';
import { ChevronDown, ChevronUp } from 'lucide-react';

// Convert raw minutes (number or "264 mins" string) → "4h 24m" / "45 min"
function formatDuration(val) {
  const mins = typeof val === 'string' ? parseInt(val) : (val || 0);
  if (mins <= 0) return '—';
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

const defaultSafestFactors = {
  lighting: { score: 92, status: '92% Streetlights' },
  cctv: { score: 88, status: 'Active CCTV' },
  police: { score: 85, status: 'Outpost 300m' },
  crime: { score: 90, status: 'Low Risk' },
  accident: { score: 85, status: 'Clear Road' },
  traffic: { score: 78, status: 'Moderate' },
  community: { score: 94, status: '4.8 ★ (120+ reviews)' },
};

const defaultShortestFactors = {
  lighting: { score: 60, status: 'Partial Lights' },
  cctv: { score: 55, status: 'Limited' },
  police: { score: 50, status: '1.2 km away' },
  crime: { score: 58, status: 'Moderate Risk' },
  accident: { score: 62, status: 'Traffic Junction' },
  traffic: { score: 80, status: 'Heavy' },
  community: { score: 72, status: '3.6 ★ (45 reviews)' },
};

export default function RouteOptions({ routes, singleRouteOnly = false, selectedRouteKey = 'safest', onSelectRoute, onNavigate }) {
  const [showFactors, setShowFactors] = useState(false);
  if (!routes || !routes.shortest || !routes.safest) return null;

  const { shortest, safest } = routes;

  const getScoreColorClass = (score) => {
    if (score >= 75) return 'bg-emerald-500 text-white';
    if (score >= 50) return 'bg-amber-500 text-white';
    return 'bg-rose-500 text-white';
  };

  const getLabelBadgeClass = (label) => {
    if (label === 'Safe') return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    if (label === 'Moderate') return 'bg-amber-100 text-amber-800 border-amber-200';
    return 'bg-rose-100 text-rose-800 border-rose-200';
  };

  // When only 1 real road route exists, show a single unified card
  if (singleRouteOnly) {
    return (
      <div className="w-full max-w-2xl mt-3 animate-fadeIn">
        <div
          onClick={() => onSelectRoute && onSelectRoute('safest')}
          className="bg-white rounded-2xl p-4 border ring-2 ring-emerald-400 border-emerald-400 shadow-lg cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-bold text-emerald-700 flex items-center space-x-1">
              <span>🛡️</span>
              <span>Optimal Route</span>
            </h3>
            <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200 uppercase tracking-wide">
              Shortest = Safest
            </span>
          </div>

          <div className="flex items-center justify-between mb-1">
            <div>
              <div className="text-xl font-extrabold text-slate-800">{shortest.distance}</div>
              <div className="text-xs text-slate-500">{formatDuration(shortest.durationMin || shortest.duration)} travel time</div>
            </div>
            <div className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-extrabold text-sm shadow ${getScoreColorClass(shortest.safetyScore)}`}>
                {shortest.safetyScore}
              </div>
              <span className="text-[9px] font-semibold text-slate-400 mt-0.5">Safety</span>
            </div>
          </div>

          <p className="text-xs text-slate-500 mb-2 mt-1">
            ✅ Only one road route available between these locations. It's both the shortest and safest path.
          </p>

          <button
            type="button"
            className="w-full py-2 px-3 rounded-xl font-semibold text-xs bg-emerald-600 text-white shadow"
          >
            Navigate This Route
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mt-3 flex flex-col md:flex-row gap-4 animate-fadeIn">
      {/* Mobile Tab Switcher (Visible only on mobile) */}
      <div className="flex md:hidden w-full bg-slate-100 p-1 rounded-xl gap-1 border border-slate-200 mb-1">
        <button
          type="button"
          onClick={() => onSelectRoute && onSelectRoute('safest')}
          className={`flex-1 py-2 px-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
            selectedRouteKey === 'safest'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'text-slate-600 hover:bg-slate-200'
          }`}
        >
          <span>🛡️ Safest ({safest.distance})</span>
        </button>
        <button
          type="button"
          onClick={() => onSelectRoute && onSelectRoute('shortest')}
          className={`flex-1 py-2 px-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
            selectedRouteKey === 'shortest'
              ? 'bg-amber-500 text-white shadow-md'
              : 'text-slate-600 hover:bg-slate-200'
          }`}
        >
          <span>📍 Shortest ({shortest.distance})</span>
        </button>
      </div>

      {/* Card 1 — Shortest Route */}
      <div
        onClick={() => onSelectRoute && onSelectRoute('shortest')}
        className={`flex-1 bg-white rounded-2xl p-4 border transition-all cursor-pointer ${
          selectedRouteKey === 'shortest'
            ? 'ring-2 ring-amber-400 border-amber-400 shadow-lg scale-[1.02]'
            : 'border-slate-200 hover:border-slate-300 shadow-sm'
        } ${selectedRouteKey !== 'shortest' ? 'hidden md:block' : ''}`}
      >
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold text-amber-600 flex items-center space-x-1">
            <span>📍</span>
            <span>Shortest Route</span>
          </h3>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getLabelBadgeClass(shortest.safetyLabel)}`}>
            {shortest.safetyLabel || 'Moderate'}
          </span>
        </div>

        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-xl font-extrabold text-slate-800">{shortest.distance}</div>
            <div className="text-xs text-slate-500">{formatDuration(shortest.durationMin || shortest.duration)} travel time</div>
          </div>
          <div className="flex flex-col items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-extrabold text-sm shadow ${getScoreColorClass(shortest.safetyScore)}`}>
              {shortest.safetyScore}
            </div>
            <span className="text-[9px] font-semibold text-slate-400 mt-0.5">Safety</span>
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (selectedRouteKey === 'shortest' && onNavigate) {
              onNavigate('shortest');
            } else {
              if (onSelectRoute) onSelectRoute('shortest');
            }
          }}
          className={`w-full py-2.5 px-3 rounded-xl font-semibold text-xs transition-all ${
            selectedRouteKey === 'shortest'
              ? 'bg-amber-500 text-white shadow ring-2 ring-amber-300'
              : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
          }`}
        >
          {selectedRouteKey === 'shortest' ? '🚀 Start Navigation →' : 'Select This Route'}
        </button>

        {/* Safety Factor Breakdown Toggle */}
        <div className="mt-3 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowFactors(!showFactors);
            }}
            className="w-full flex items-center justify-between text-[11px] font-bold text-slate-600 hover:text-slate-800 transition-colors"
          >
            <span>📊 Safety Factors & Community Rating</span>
            {showFactors ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
          {showFactors && (
            <div className="mt-2">
              <SafetyFactors factors={shortest.safetyFactors || defaultShortestFactors} />
            </div>
          )}
        </div>
      </div>

      {/* Card 2 — Safest Route */}
      <div
        onClick={() => onSelectRoute && onSelectRoute('safest')}
        className={`flex-1 bg-white rounded-2xl p-4 border transition-all cursor-pointer relative ${
          selectedRouteKey === 'safest'
            ? 'ring-2 ring-emerald-500 border-emerald-500 shadow-lg scale-[1.02]'
            : 'border-slate-200 hover:border-slate-300 shadow-sm'
        } ${selectedRouteKey !== 'safest' ? 'hidden md:block' : ''}`}
      >
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold text-emerald-600 flex items-center space-x-1">
            <span>🛡️</span>
            <span>Safest Route</span>
          </h3>
          <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200 tracking-wide uppercase">
            RECOMMENDED
          </span>
        </div>

        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-xl font-extrabold text-slate-800">{safest.distance}</div>
            <div className="text-xs text-slate-500">{formatDuration(safest.durationMin || safest.duration)} travel time</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center font-extrabold text-sm shadow">
              {safest.safetyScore}
            </div>
            <span className="text-[9px] font-semibold text-slate-400 mt-0.5">Safety</span>
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (selectedRouteKey === 'safest' && onNavigate) {
              onNavigate('safest');
            } else {
              if (onSelectRoute) onSelectRoute('safest');
            }
          }}
          className={`w-full py-2.5 px-3 rounded-xl font-semibold text-xs transition-all ${
            selectedRouteKey === 'safest'
              ? 'bg-emerald-600 text-white shadow ring-2 ring-emerald-300'
              : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
          }`}
        >
          {selectedRouteKey === 'safest' ? '🚀 Start Navigation →' : 'Select This Route'}
        </button>

        {/* Safety Factor Breakdown Toggle */}
        <div className="mt-3 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowFactors(!showFactors);
            }}
            className="w-full flex items-center justify-between text-[11px] font-bold text-slate-600 hover:text-slate-800 transition-colors"
          >
            <span>📊 Safety Factors & Community Rating</span>
            {showFactors ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
          {showFactors && (
            <div className="mt-2">
              <SafetyFactors factors={safest.safetyFactors || defaultSafestFactors} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
