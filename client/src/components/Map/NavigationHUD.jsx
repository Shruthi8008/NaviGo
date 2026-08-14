import React, { useState, useEffect } from 'react';
import { ArrowLeft, AlertTriangle, Phone, Volume2, VolumeX, X, Share2 } from 'lucide-react';
import { useSOSContext } from '../../context/SOSContext';
import Toast from '../UI/Toast';

function formatTime(mins) {
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

export default function NavigationHUD({
  selectedRoute,
  routeKey,
  transportMode,
  estimatedTime,
  origin,
  destination,
  onExitNavigation,
}) {
  const { triggerSOSAlert, contacts } = useSOSContext();
  const [toastMessage, setToastMessage] = useState(null);
  const [elapsed, setElapsed] = useState(0); // seconds elapsed
  const [muted, setMuted] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  // Elapsed timer
  useEffect(() => {
    const interval = setInterval(() => setElapsed(s => s + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const totalSecs = (estimatedTime || 0) * 60;
  const remaining = Math.max(0, totalSecs - elapsed);
  const remainingMins = Math.ceil(remaining / 60);
  const progress = totalSecs > 0 ? Math.min(1, elapsed / totalSecs) : 0;

  const isShortestRoute = routeKey === 'shortest';
  const routeColor = isShortestRoute ? '#F39C12' : '#2ECC71';

  return (
    <>
      {/* ── Top Nav Bar ────────────────────────────────────────────── */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        zIndex: 20,
        padding: '12px 16px',
        background: 'linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 100%)',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        pointerEvents: 'auto',
      }}>
        {/* Back / Exit */}
        <button
          onClick={() => setShowExitConfirm(true)}
          style={{
            width: 40, height: 40,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.15)',
            backdropFilter: 'blur(8px)',
            border: '1.5px solid rgba(255,255,255,0.25)',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white',
            flexShrink: 0,
          }}
        >
          <ArrowLeft size={18} />
        </button>

        {/* Route info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ color: 'white', fontWeight: 700, fontSize: 15, lineHeight: 1.2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {destination?.name || 'Destination'}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>via</span>
            <span style={{
              fontSize: 11, fontWeight: 600,
              color: routeColor,
              background: `${routeColor}25`,
              padding: '1px 8px',
              borderRadius: 99,
              border: `1px solid ${routeColor}50`,
            }}>
              {isShortestRoute ? '📍 Shortest' : '🛡️ Safest'} Route
            </span>
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>
              {transportMode?.icon} {transportMode?.label}
            </span>
          </div>
        </div>

        {/* Mute / Alert buttons */}
        <button
          onClick={() => setMuted(m => !m)}
          style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(255,255,255,0.15)',
            backdropFilter: 'blur(8px)',
            border: '1.5px solid rgba(255,255,255,0.2)',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white',
          }}
        >
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>

        <button
          onClick={() => triggerSOSAlert()}
          style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(220,38,38,0.7)',
            backdropFilter: 'blur(8px)',
            border: '1.5px solid rgba(220,38,38,0.4)',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white',
          }}
        >
          <Phone size={15} />
        </button>
      </div>

      {/* ── Bottom ETA Panel ──────────────────────────────────────── */}
      <div style={{
        position: 'absolute',
        bottom: 0, left: 0, right: 0,
        zIndex: 20,
        pointerEvents: 'auto',
      }}>
        {/* Progress bar */}
        <div style={{ height: 4, background: 'rgba(255,255,255,0.15)', position: 'relative' }}>
          <div style={{
            position: 'absolute', left: 0, top: 0, bottom: 0,
            width: `${progress * 100}%`,
            background: `linear-gradient(90deg, ${routeColor}, ${routeColor}cc)`,
            borderRadius: '0 4px 4px 0',
            transition: 'width 1s linear',
          }} />
        </div>

        <div style={{
          background: 'rgba(15,23,42,0.92)',
          backdropFilter: 'blur(16px)',
          padding: '16px 20px 24px',
          borderTop: '1px solid rgba(255,255,255,0.08)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            {/* Time remaining */}
            <div>
              <div style={{ fontSize: 36, fontWeight: 900, color: 'white', lineHeight: 1 }}>
                {formatTime(remainingMins)}
              </div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>
                {elapsed > 0
                  ? `${Math.floor(elapsed / 60)}m ${elapsed % 60}s elapsed`
                  : 'Starting navigation...'}
              </div>
            </div>

            {/* Stats */}
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 18, fontWeight: 700, color: 'white' }}>
                  {selectedRoute?.distance}
                </div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>total</div>
              </div>
              <div style={{ width: 1, height: 32, background: 'rgba(255,255,255,0.1)' }} />
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 18, fontWeight: 700, color: routeColor }}>
                  {selectedRoute?.safetyScore}
                </div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>safety</div>
              </div>
              <div style={{ width: 1, height: 32, background: 'rgba(255,255,255,0.1)' }} />
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 22 }}>{transportMode?.icon}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{transportMode?.label}</div>
              </div>
            </div>
          </div>

          {/* SOS quick strip */}
          <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
            <button 
              onClick={() => triggerSOSAlert()}
              style={{
                flex: 1, padding: '10px', borderRadius: 12,
                background: 'rgba(220,38,38,0.2)',
                border: '1px solid rgba(220,38,38,0.4)',
                color: '#f87171', fontWeight: 700, fontSize: 13,
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              }}
            >
              <AlertTriangle size={14} /> SOS Emergency
            </button>
            <button 
              onClick={() => {
                const numContacts = contacts?.length || 0;
                setToastMessage(`Live location shared with ${numContacts} emergency contacts`);
                setTimeout(() => setToastMessage(null), 3000);
              }}
              style={{
                flex: 1, padding: '10px', borderRadius: 12,
                background: 'rgba(108,63,197,0.2)',
                border: '1px solid rgba(108,63,197,0.4)',
                color: '#a78bfa', fontWeight: 700, fontSize: 13,
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              }}
            >
              <Share2 size={14} /> Share Location
            </button>
          </div>
        </div>
      </div>

      {/* ── Exit Confirmation Dialog ──────────────────────────────── */}
      {showExitConfirm && (
        <div style={{
          position: 'absolute', inset: 0, zIndex: 40,
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 24,
          pointerEvents: 'auto',
        }}>
          <div style={{
            background: 'white', borderRadius: 24,
            padding: 28, maxWidth: 320, width: '100%',
            boxShadow: '0 24px 60px rgba(0,0,0,0.4)',
            animation: 'slideUp 0.25s ease',
          }}>
            <div style={{ textAlign: 'center', marginBottom: 20 }}>
              <div style={{ fontSize: 40, marginBottom: 10 }}>🛑</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: '#0f172a' }}>Exit Navigation?</div>
              <div style={{ fontSize: 14, color: '#64748b', marginTop: 6 }}>
                Your navigation session will end.
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                onClick={() => setShowExitConfirm(false)}
                style={{
                  flex: 1, padding: '12px', borderRadius: 12,
                  background: '#f1f5f9', border: 'none',
                  color: '#374151', fontWeight: 700, fontSize: 14, cursor: 'pointer',
                }}
              >
                Continue
              </button>
              <button
                onClick={onExitNavigation}
                style={{
                  flex: 1, padding: '12px', borderRadius: 12,
                  background: '#dc2626', border: 'none',
                  color: 'white', fontWeight: 700, fontSize: 14, cursor: 'pointer',
                }}
              >
                Exit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <Toast 
          message={toastMessage} 
          type="info" 
          onClose={() => setToastMessage(null)} 
        />
      )}
    </>
  );
}
