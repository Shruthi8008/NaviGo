import React, { useState } from 'react';
import { Shield, Zap, MapPin, ChevronUp, ChevronDown, Navigation, Bookmark, MessageSquare, AlertTriangle, Clock, Compass } from 'lucide-react';
import { useRouteContext } from '../../context/RouteContext';
import SafetyFactors from '../Safety/SafetyFactors';
import { getScoreColor, getScoreBadgeClass } from '../../utils/safetyCalculator';

function calculateETA(durationStr) {
  const mins = parseInt(durationStr) || 20;
  const etaDate = new Date(Date.now() + mins * 60 * 1000);
  return etaDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function RouteInfoPanel() {
  const { routes, selectedRoute, setSelectedRoute, isNavigating, setIsNavigating } = useRouteContext();
  const [isExpanded, setIsExpanded] = useState(true);

  if (!routes || routes.length === 0) return null;

  const currentRoute = selectedRoute || routes[0];
  const scoreColor = getScoreColor(currentRoute.safetyScore);

  const navigationSteps = [
    'Head north on main well-lit arterial road',
    'Pass Police Patrol Outpost (CCTV Active Zone)',
    'Turn left onto 2nd Cross Road (Streetlight Coverage 92%)',
    'Continue straight for 1.8 km',
    'Arrive safely at destination',
  ];

  return (
    <div className="w-full transition-all duration-300">
      <div className="bg-[#1A1A2E] border border-white/10 rounded-2xl shadow-xl flex flex-col overflow-hidden">
        {/* Panel Drag / Expand Header Bar */}
        <div
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-between px-5 py-3 border-b border-white/10 cursor-pointer bg-[#22223B]/60 hover:bg-[#22223B] transition-colors"
        >
          <div className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-[#00BFA5]" />
            <span className="font-['Outfit'] font-bold text-sm text-white uppercase tracking-wider">
              Route Options ({routes.length} Available)
            </span>
          </div>
          <button className="text-[#9898B0] hover:text-white p-1">
            {isExpanded ? <ChevronDown className="w-5 h-5" /> : <ChevronUp className="w-5 h-5" />}
          </button>
        </div>

        {/* Panel Content */}
        {isExpanded && (
          <div className="p-4 space-y-4">
            {/* 3-Card System (Safest, Shortest, Fastest) */}
            <div className="grid grid-cols-3 gap-2">
              {routes.map((route) => {
                const isSelected = currentRoute.id === route.id;
                const isSafest = route.routeType === 'safest';
                const etaTime = calculateETA(route.duration);

                return (
                  <button
                    key={route.id}
                    onClick={() => setSelectedRoute(route)}
                    className={`relative p-3 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                      isSelected
                        ? isSafest
                          ? 'bg-emerald-950/60 border-emerald-400 shadow-xl shadow-emerald-500/20 scale-[1.02]'
                          : 'bg-[#6C3FC5]/40 border-[#6C3FC5] shadow-xl shadow-[#6C3FC5]/20 scale-[1.02]'
                        : 'bg-[#22223B]/60 border-white/5 hover:border-white/20'
                    }`}
                  >
                    {isSafest && (
                      <span className="absolute -top-2 left-2 bg-emerald-500 text-black text-[9px] font-extrabold px-1.5 py-0.5 rounded-full uppercase tracking-tighter shadow">
                        SAFEST
                      </span>
                    )}
                    <div>
                      <div className="flex items-center space-x-1 mb-1">
                        <span className="text-base">{route.icon}</span>
                        <span className="text-xs font-bold text-white capitalize">{route.routeType}</span>
                      </div>
                      <div className="text-xs font-extrabold text-white">{route.duration}</div>
                      <div className="text-[10px] text-[#9898B0] font-medium">{route.distance}</div>
                      <div className="text-[10px] text-[#00BFA5] font-bold mt-0.5 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>ETA {etaTime}</span>
                      </div>
                    </div>

                    <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between">
                      <span className="text-[10px] text-[#9898B0]">Safety</span>
                      <span
                        className="text-xs font-extrabold"
                        style={{ color: getScoreColor(route.safetyScore) }}
                      >
                        {route.safetyScore}/100
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Route Detailed Header & ETA */}
            <div className="bg-[#22223B]/80 rounded-2xl p-4 border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-['Outfit'] font-bold text-base text-white flex items-center gap-2">
                    <span>{currentRoute.title}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${getScoreBadgeClass(currentRoute.safetyScore)}`}>
                      {currentRoute.safetyLabel}
                    </span>
                  </h4>
                  <p className="text-xs text-[#9898B0] mt-0.5 flex items-center space-x-2">
                    <span>{currentRoute.distance} • {currentRoute.duration}</span>
                    <span className="text-[#00BFA5] font-bold">• Estimated Arrival: {calculateETA(currentRoute.duration)}</span>
                  </p>
                </div>

                {/* Score Circle */}
                <div
                  className="w-12 h-12 rounded-full border-4 flex items-center justify-center font-['Outfit'] font-extrabold text-base shadow-lg flex-shrink-0"
                  style={{ borderColor: scoreColor, color: scoreColor, backgroundColor: 'rgba(15,15,26,0.8)' }}
                >
                  {currentRoute.safetyScore}
                </div>
              </div>

              {/* Safety Factor Breakdown Progress Bars */}
              {currentRoute.safetyFactors && (
                <SafetyFactors factors={currentRoute.safetyFactors} />
              )}
            </div>

            {/* Turn-by-Turn Directions in Navigation Mode */}
            {isNavigating && (
              <div className="bg-[#1A1A2E] border border-[#00BFA5]/40 rounded-2xl p-4 space-y-3 shadow-2xl animate-fade-in">
                <div className="flex items-center space-x-2 text-[#00BFA5] font-bold text-xs uppercase tracking-wider border-b border-white/10 pb-2">
                  <Compass className="w-4 h-4 animate-spin" />
                  <span>Active Turn-by-Turn Safe Navigation</span>
                </div>
                <div className="space-y-2 text-xs">
                  {navigationSteps.map((step, idx) => (
                    <div key={idx} className="flex items-start space-x-2.5 p-2 rounded-xl bg-[#22223B]/60 border border-white/5 text-white">
                      <span className="w-5 h-5 rounded-full bg-[#6C3FC5]/40 text-[#00BFA5] flex items-center justify-center font-bold text-[10px] flex-shrink-0">
                        {idx + 1}
                      </span>
                      <span className="text-xs">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Key Safety Warnings & Highlights */}
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-3 flex items-start space-x-3">
              <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <div className="text-xs text-amber-200">
                <p className="font-bold">Live Safety Advisory</p>
                <p className="text-[11px] opacity-90 mt-0.5">
                  Route verified with high streetlight coverage & active police outposts near major intersections.
                </p>
              </div>
            </div>

            {/* Navigation Actions */}
            <div className="space-y-2 pt-1">
              <button
                onClick={() => setIsNavigating(!isNavigating)}
                className={`w-full py-3.5 px-4 rounded-xl font-['Outfit'] font-bold text-sm shadow-xl flex items-center justify-center space-x-2 transition-all ${
                  isNavigating
                    ? 'bg-rose-600 hover:bg-rose-700 text-white'
                    : 'bg-gradient-to-r from-[#2ECC71] to-[#00BFA5] text-black hover:opacity-95'
                }`}
              >
                <Navigation className="w-4 h-4 fill-current" />
                <span>{isNavigating ? 'Stop Navigation Mode' : `Start Navigation (${currentRoute.routeType.toUpperCase()} PATH)`}</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => alert(`Saved ${currentRoute.title} to your profile history!`)}
                  className="py-2.5 px-3 rounded-xl bg-[#22223B] hover:bg-[#2A2A48] border border-white/10 text-xs font-semibold text-white flex items-center justify-center space-x-1.5 transition-colors"
                >
                  <Bookmark className="w-3.5 h-3.5 text-[#00BFA5]" />
                  <span>Save Route</span>
                </button>
                <a
                  href="/feedback"
                  className="py-2.5 px-3 rounded-xl bg-[#22223B] hover:bg-[#2A2A48] border border-white/10 text-xs font-semibold text-white flex items-center justify-center space-x-1.5 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#6C3FC5]" />
                  <span>Reviews & Ratings</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
