import React, { useState, useEffect } from 'react';
import MapView from '../components/Map/MapView';
import SearchBar from '../components/Search/SearchBar';
import RouteOptions from '../components/Route/RouteOptions';
import TransportModeSelector from '../components/Route/TransportModeSelector';
import NavigationHUD from '../components/Map/NavigationHUD';
import SOSButton from '../components/SOS/SOSButton';
import SOSModal from '../components/SOS/SOSModal';
import IncidentReport from '../components/Safety/IncidentReport';
import FeedbackModal from '../components/Feedback/FeedbackModal';
import { AlertTriangle, Plus, Eye, EyeOff } from 'lucide-react';

// App navigation states
// 'search'    → show search + route cards
// 'transport' → show transport mode picker (bottom sheet)
// 'navigation'→ fullscreen map + NavigationHUD only

export default function Home() {
  const [appState, setAppState] = useState('search'); // 'search' | 'transport' | 'navigation'

  const [routes, setRoutes] = useState(null);
  const [singleRouteOnly, setSingleRouteOnly] = useState(false);
  const [selectedRouteKey, setSelectedRouteKey] = useState('safest');
  const [origin, setOrigin] = useState(null);
  const [destination, setDestination] = useState(null);
  const [isMobileMapFocused, setIsMobileMapFocused] = useState(false);

  // Transport / Navigation state
  const [navigationMode, setNavigationMode] = useState(null); // { mode, estimatedTime }

  const [isIncidentModalOpen, setIsIncidentModalOpen] = useState(false);
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);

  // Reset all state on fresh mount
  useEffect(() => {
    setRoutes(null);
    setSingleRouteOnly(false);
    setSelectedRouteKey('safest');
    setOrigin(null);
    setDestination(null);
    setAppState('search');
    setNavigationMode(null);
  }, []);

  // ── Handlers ──────────────────────────────────────────────────────

  const handleRouteFound = ({ shortest, safest, origin: fromPlace, destination: toPlace, singleRouteOnly: singleOnly }) => {
    setRoutes({ shortest, safest });
    setSingleRouteOnly(!!singleOnly);
    setSelectedRouteKey('safest');
    setOrigin(fromPlace);
    setDestination(toPlace);
    setAppState('search');
  };

  const handleSelectRoute = (key) => {
    setSelectedRouteKey(key);
  };

  // Called when "🚀 Start Navigation →" is clicked — opens transport picker
  const handleNavigate = (routeKey) => {
    setSelectedRouteKey(routeKey);
    setAppState('transport');
  };

  // Called when a transport mode is selected and "Start Navigation" is tapped
  const handleStartNavigation = ({ mode, estimatedTime }) => {
    setNavigationMode({ mode, estimatedTime });
    setAppState('navigation');
  };

  // Called when user exits navigation
  const handleExitNavigation = () => {
    setNavigationMode(null);
    setAppState('search');
  };

  // ── Derived ───────────────────────────────────────────────────────
  const selectedRoute = routes
    ? (selectedRouteKey === 'shortest' ? routes.shortest : routes.safest)
    : null;

  const isNavigating = appState === 'navigation';

  // Hide the top navbar during active GPS navigation
  useEffect(() => {
    if (isNavigating) {
      document.body.classList.add('navigation-mode');
    } else {
      document.body.classList.remove('navigation-mode');
    }
    return () => document.body.classList.remove('navigation-mode');
  }, [isNavigating]);

  return (
    <div className={`relative w-full overflow-hidden bg-slate-900 ${isNavigating ? 'fixed inset-0 z-50 h-screen' : 'h-[calc(100vh-65px)]'}`}>

      {/* ── Map (always fullscreen, behind everything) ── */}
      <div
        className="w-full h-full absolute inset-0 z-0"
        style={isNavigating ? { top: 0, left: 0, right: 0, bottom: 0 } : undefined}
      >
        <MapView
          routes={routes}
          origin={origin}
          destination={destination}
          selectedRouteKey={selectedRouteKey}
          navigationMode={isNavigating}
        />
      </div>

      {/* ══ STATE: search ══════════════════════════════════════════ */}
      {appState === 'search' && (
        <>
          {/* Top Floating Control Panel */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 w-full max-w-2xl px-4 flex flex-col items-center pointer-events-auto">
            <SearchBar
              onRouteFound={handleRouteFound}
              onOriginChange={setOrigin}
              onDestinationChange={setDestination}
            />

            {routes && (
              <>
                {/* Mobile View Toggle Button */}
                <button
                  type="button"
                  onClick={() => setIsMobileMapFocused(!isMobileMapFocused)}
                  className="sm:hidden mt-2 px-4 py-1.5 rounded-full bg-slate-900/90 backdrop-blur border border-purple-400/40 text-purple-200 text-xs font-bold shadow-xl flex items-center space-x-2 transition-all active:scale-95"
                >
                  {isMobileMapFocused ? (
                    <>
                      <Eye className="w-3.5 h-3.5 text-purple-300" />
                      <span>📋 Show Route Cards</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-3.5 h-3.5 text-emerald-400" />
                      <span>👁️ View Full Map</span>
                    </>
                  )}
                </button>

                <div className={`w-full ${isMobileMapFocused ? 'hidden sm:block' : 'block'}`}>
                  <RouteOptions
                    routes={routes}
                    singleRouteOnly={singleRouteOnly}
                    selectedRouteKey={selectedRouteKey}
                    onSelectRoute={handleSelectRoute}
                    onNavigate={handleNavigate}
                  />
                </div>
              </>
            )}
          </div>

          {/* Top Right Quick Actions (Floating on right on mobile, top-right on desktop) */}
          <div className="absolute bottom-24 right-4 sm:top-4 sm:bottom-auto sm:right-4 z-20 flex flex-col sm:flex-row items-end sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
            <button
              onClick={() => setIsIncidentModalOpen(true)}
              className="px-3.5 py-2.5 rounded-xl bg-rose-600 border border-rose-500/50 text-white hover:bg-rose-700 transition-all shadow-xl flex items-center space-x-2 text-xs font-bold"
            >
              <AlertTriangle className="w-4 h-4" />
              <span className="hidden sm:inline">Report Incident</span>
            </button>

            <button
              onClick={() => setIsFeedbackModalOpen(true)}
              className="px-3.5 py-2.5 rounded-xl bg-[#6C3FC5] border border-purple-500/50 text-white hover:bg-[#5b33ab] transition-all shadow-xl flex items-center space-x-2 text-xs font-bold"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Review</span>
            </button>
          </div>

          {/* SOS Button */}
          <SOSButton />
        </>
      )}

      {/* ══ STATE: transport (bottom sheet modal) ══════════════════ */}
      {appState === 'transport' && selectedRoute && (
        <TransportModeSelector
          selectedRoute={selectedRoute}
          routeKey={selectedRouteKey}
          onBack={() => setAppState('search')}
          onStartNavigation={handleStartNavigation}
        />
      )}

      {/* ══ STATE: navigation (fullscreen map + HUD only) ══════════ */}
      {appState === 'navigation' && navigationMode && selectedRoute && (
        <NavigationHUD
          selectedRoute={selectedRoute}
          routeKey={selectedRouteKey}
          transportMode={navigationMode.mode}
          estimatedTime={navigationMode.estimatedTime}
          origin={origin}
          destination={destination}
          onExitNavigation={handleExitNavigation}
        />
      )}

      {/* Modals (always rendered regardless of state) */}
      <SOSModal />
      <IncidentReport
        isOpen={isIncidentModalOpen}
        onClose={() => setIsIncidentModalOpen(false)}
      />
      <FeedbackModal
        isOpen={isFeedbackModalOpen}
        onClose={() => setIsFeedbackModalOpen(false)}
      />
    </div>
  );
}
