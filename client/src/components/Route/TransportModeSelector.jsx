import React, { useState } from 'react';
import { ArrowLeft, Navigation } from 'lucide-react';

// Transport mode definitions — speeds only used as fallback if backend doesn't provide real durations
const MODES = [
  { key: 'car',   icon: '🚗', label: 'Car',    fallbackSpeed: 45, color: '#6C3FC5', desc: 'Drive' },
  { key: 'bike',  icon: '🏍️', label: 'Bike',   fallbackSpeed: 35, color: '#E67E22', desc: 'Ride' },
  { key: 'bus',   icon: '🚌', label: 'Bus',     fallbackSpeed: 22, color: '#2980B9', desc: 'Transit' },
  { key: 'auto',  icon: '🛺', label: 'Auto',    fallbackSpeed: 30, color: '#27AE60', desc: 'Rickshaw' },
  { key: 'walk',  icon: '🚶', label: 'Walk',    fallbackSpeed: 5,  color: '#7F8C8D', desc: 'On foot' },
  { key: 'cycle', icon: '🚲', label: 'Cycle',   fallbackSpeed: 15, color: '#16A085', desc: 'Pedal' },
];

function formatTime(mins) {
  if (!mins || mins <= 0) return '—';
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

export default function TransportModeSelector({ selectedRoute, routeKey, onBack, onStartNavigation }) {
  const [selectedMode, setSelectedMode] = useState('car');

  if (!selectedRoute) return null;

  const distKm = selectedRoute.distanceKm || parseFloat(selectedRoute.distance) || 1;
  const serverModeDurations = selectedRoute.modeDurations || {};

  // Get time for a mode:
  // 1. Use server-provided real OSRM duration if available
  // 2. Fall back to distance / fallbackSpeed if server didn't return it
  const getModeTime = (mode) => {
    if (serverModeDurations[mode.key] && serverModeDurations[mode.key] > 0) {
      return serverModeDurations[mode.key]; // ← real OSRM-derived time
    }
    return Math.ceil((distKm / mode.fallbackSpeed) * 60); // ← fallback
  };

  const activeMode = MODES.find(m => m.key === selectedMode);
  const activeTime = getModeTime(activeMode);
  const isShortestRoute = routeKey === 'shortest';

  // Check if we have real server data (not just fallback)
  const hasRealData = Object.keys(serverModeDurations).length > 0;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 50,
      display: 'flex',
      alignItems: 'flex-end',
      background: 'rgba(0,0,0,0.45)',
      backdropFilter: 'blur(2px)',
      animation: 'fadeIn 0.2s ease',
    }}>
      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        .mode-card {
          transition: all 0.18s cubic-bezier(0.34,1.56,0.64,1);
          cursor: pointer;
          border-radius: 16px;
          padding: 14px 10px;
          text-align: center;
          border: 2px solid transparent;
          background: #f8fafc;
          flex: 1;
          min-width: 80px;
        }
        .mode-card:hover { transform: translateY(-3px); }
        .mode-card.active {
          border-color: var(--mode-color);
          background: white;
          transform: translateY(-4px);
          box-shadow: 0 8px 24px -4px rgba(0,0,0,0.18);
        }
        .start-btn {
          background: linear-gradient(135deg, #6C3FC5, #9b59b6);
          border: none;
          color: white;
          border-radius: 16px;
          padding: 16px;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.2s;
          box-shadow: 0 6px 20px rgba(108,63,197,0.4);
          width: 100%;
        }
        .start-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(108,63,197,0.5);
        }
        .start-btn:active { transform: translateY(0); }
      `}</style>

      <div style={{
        width: '100%',
        background: 'white',
        borderRadius: '28px 28px 0 0',
        padding: '24px 20px 36px',
        animation: 'slideUp 0.3s cubic-bezier(0.34,1.1,0.64,1)',
        maxHeight: '92vh',
        overflowY: 'auto',
      }}>
        {/* Handle bar */}
        <div style={{ width: 40, height: 4, background: '#e2e8f0', borderRadius: 99, margin: '0 auto 20px' }} />

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <button
            onClick={onBack}
            style={{
              width: 38, height: 38, borderRadius: '50%',
              border: '2px solid #e2e8f0', background: '#f8fafc',
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <ArrowLeft size={16} color="#64748b" />
          </button>
          <div>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }}>
              Choose Transport Mode
            </div>
            <div style={{ fontSize: 13, color: '#64748b', marginTop: 2 }}>
              {isShortestRoute ? '📍 Shortest Route' : '🛡️ Safest Route'} · {selectedRoute.distance}
              {hasRealData && (
                <span style={{ marginLeft: 6, fontSize: 11, color: '#10b981', fontWeight: 600 }}>
                  ✓ Live times
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Selected mode highlight card */}
        <div style={{
          background: `linear-gradient(135deg, ${activeMode.color}18, ${activeMode.color}08)`,
          border: `1.5px solid ${activeMode.color}40`,
          borderRadius: 16,
          padding: '14px 18px',
          marginBottom: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 30 }}>{activeMode.icon}</span>
            <div>
              <div style={{ fontWeight: 700, color: '#0f172a', fontSize: 15 }}>{activeMode.label}</div>
              <div style={{ fontSize: 12, color: '#64748b' }}>
                {activeMode.desc}
                {hasRealData && serverModeDurations[activeMode.key]
                  ? ' · actual route data'
                  : ` · avg ${activeMode.fallbackSpeed} km/h`
                }
              </div>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 30, fontWeight: 800, color: activeMode.color, lineHeight: 1 }}>
              {formatTime(activeTime)}
            </div>
            <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>estimated</div>
          </div>
        </div>

        {/* Mode grid */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
          {MODES.map((mode) => {
            const time = getModeTime(mode);
            const isActive = selectedMode === mode.key;
            return (
              <div
                key={mode.key}
                className={`mode-card ${isActive ? 'active' : ''}`}
                style={{ '--mode-color': mode.color }}
                onClick={() => setSelectedMode(mode.key)}
              >
                <div style={{ fontSize: 26, marginBottom: 4 }}>{mode.icon}</div>
                <div style={{
                  fontSize: 12, fontWeight: 700,
                  color: isActive ? mode.color : '#374151',
                  marginBottom: 4,
                }}>
                  {mode.label}
                </div>
                <div style={{
                  fontSize: 11, fontWeight: 600,
                  color: isActive ? mode.color : '#6b7280',
                  background: isActive ? `${mode.color}15` : '#f1f5f9',
                  borderRadius: 6,
                  padding: '2px 6px',
                  display: 'inline-block',
                }}>
                  {formatTime(time)}
                </div>
              </div>
            );
          })}
        </div>

        {/* Route summary strip */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          <div style={{ flex: 1, background: '#f8fafc', borderRadius: 12, padding: '10px 14px', textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Distance</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: '#1e293b', marginTop: 2 }}>{selectedRoute.distance}</div>
          </div>
          <div style={{ flex: 1, background: '#f8fafc', borderRadius: 12, padding: '10px 14px', textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>ETA</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: '#1e293b', marginTop: 2 }}>{formatTime(activeTime)}</div>
          </div>
          <div style={{
            flex: 1,
            background: isShortestRoute ? '#fef3c7' : '#dcfce7',
            borderRadius: 12, padding: '10px 14px', textAlign: 'center',
          }}>
            <div style={{ fontSize: 11, color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Safety</div>
            <div style={{
              fontSize: 15, fontWeight: 800,
              color: isShortestRoute ? '#d97706' : '#16a34a',
              marginTop: 2,
            }}>
              {selectedRoute.safetyScore}/100
            </div>
          </div>
        </div>

        {/* All modes comparison table */}
        <div style={{
          background: '#f8fafc', borderRadius: 14, padding: '12px 16px', marginBottom: 20,
          border: '1px solid #e2e8f0',
        }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
            All modes comparison
          </div>
          {MODES.map((mode) => {
            const time = getModeTime(mode);
            const isActive = selectedMode === mode.key;
            const maxTime = Math.max(...MODES.map(m => getModeTime(m)));
            const barPct = maxTime > 0 ? (time / maxTime) * 100 : 0;
            return (
              <div
                key={mode.key}
                onClick={() => setSelectedMode(mode.key)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '6px 8px',
                  borderRadius: 8,
                  marginBottom: 4,
                  cursor: 'pointer',
                  background: isActive ? `${mode.color}12` : 'transparent',
                  transition: 'background 0.15s',
                }}
              >
                <span style={{ fontSize: 16, width: 24 }}>{mode.icon}</span>
                <span style={{ fontSize: 12, fontWeight: isActive ? 700 : 500, color: isActive ? mode.color : '#374151', width: 36 }}>
                  {mode.label}
                </span>
                <div style={{ flex: 1, height: 6, background: '#e2e8f0', borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{
                    height: '100%',
                    width: `${barPct}%`,
                    background: isActive ? mode.color : '#94a3b8',
                    borderRadius: 99,
                    transition: 'width 0.4s ease',
                  }} />
                </div>
                <span style={{ fontSize: 12, fontWeight: 700, color: isActive ? mode.color : '#374151', minWidth: 48, textAlign: 'right' }}>
                  {formatTime(time)}
                </span>
              </div>
            );
          })}
        </div>

        {/* Start Navigation CTA */}
        <button
          className="start-btn"
          onClick={() => onStartNavigation({ mode: activeMode, estimatedTime: activeTime })}
        >
          <Navigation size={18} />
          Start {activeMode.label} Navigation · {formatTime(activeTime)}
        </button>
      </div>
    </div>
  );
}
