import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { MapPin, Navigation, Search, Loader2, X } from 'lucide-react';
import { routeService } from '../../services/routeService';
import axios from 'axios';

export default function SearchBar({
  onRouteFound,
  onOriginChange,
  onDestinationChange,
}) {
  const location = useLocation();
  const [fromQuery, setFromQuery] = useState('');
  const [toQuery, setToQuery] = useState('');

  const [fromPlace, setFromPlace] = useState(null);
  const [toPlace, setToPlace] = useState(null);

  const [fromSuggestions, setFromSuggestions] = useState([]);
  const [toSuggestions, setToSuggestions] = useState([]);

  const [isLoadingRoute, setIsLoadingRoute] = useState(false);
  const [isLocatingUser, setIsLocatingUser] = useState(false);

  const [showFromSuggestions, setShowFromSuggestions] = useState(false);
  const [showToSuggestions, setShowToSuggestions] = useState(false);

  const containerRef = useRef(null);

  const updateOrigin = (place) => {
    setFromPlace(place);
    if (onOriginChange) onOriginChange(place);
  };

  const updateDestination = (place) => {
    setToPlace(place);
    if (onDestinationChange) onDestinationChange(place);
  };

  // Handle initialization from router state (e.g. navigation from petrol page)
  useEffect(() => {
    if (location.state?.destination) {
      const dest = location.state.destination;
      const destPlace = { name: dest.name, lat: dest.lat, lng: dest.lng };
      updateDestination(destPlace);
      setToQuery(dest.name);
      
      // Auto-fetch user location for "From" if possible, to make it seamless
      if (navigator.geolocation) {
        setIsLocatingUser(true);
        navigator.geolocation.getCurrentPosition(
          async (pos) => {
            const { latitude, longitude } = pos.coords;
            let originPlace;
            try {
              const res = await axios.get(`https://nominatim.openstreetmap.org/reverse`, {
                params: { lat: latitude, lon: longitude, format: 'json' },
                headers: { 'Accept-Language': 'en', 'User-Agent': 'NaviGo-App/1.0' },
              });
              const name = res.data?.display_name || 'My Location';
              originPlace = { name, lat: latitude, lng: longitude };
            } catch (err) {
              originPlace = { name: 'My Location', lat: latitude, lng: longitude };
            } finally {
              updateOrigin(originPlace);
              setFromQuery(originPlace.name);
              setIsLocatingUser(false);
              
              // Automatically search route
              if (onRouteFound) {
                setIsLoadingRoute(true);
                try {
                  const data = await routeService.suggestRoutes(originPlace, destPlace);
                  if (data && data.shortest && data.safest) {
                    onRouteFound({
                      shortest: data.shortest,
                      safest: data.safest,
                      origin: originPlace,
                      destination: destPlace,
                      singleRouteOnly: !!data.singleRouteOnly,
                    });
                  }
                } catch (err) {
                  console.error('[Auto SearchRoute Error]', err);
                } finally {
                  setIsLoadingRoute(false);
                }
              }
            }
          },
          () => setIsLocatingUser(false),
          { enableHighAccuracy: true, timeout: 5000 }
        );
      }
    }
    
    setFromSuggestions([]);
    setToSuggestions([]);
    setShowFromSuggestions(false);
    setShowToSuggestions(false);
  }, [location.state]);

  // Close dropdowns when clicking outside container
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowFromSuggestions(false);
        setShowToSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle typing in FROM field
  const handleFromChange = async (e) => {
    const value = e.target.value;
    setFromQuery(value);
    setFromPlace(null);

    if (value.length > 2) {
      setShowFromSuggestions(true);
      const results = await routeService.searchPlaces(value);
      setFromSuggestions(results);
    } else {
      setFromSuggestions([]);
      setShowFromSuggestions(false);
    }
  };

  // Handle typing in TO field
  const handleToChange = async (e) => {
    const value = e.target.value;
    setToQuery(value);
    setToPlace(null);

    if (value.length > 2) {
      setShowToSuggestions(true);
      const results = await routeService.searchPlaces(value);
      setToSuggestions(results);
    } else {
      setToSuggestions([]);
      setShowToSuggestions(false);
    }
  };

  const handleSelectFrom = (place) => {
    updateOrigin(place);
    setFromQuery(place.name);
    setShowFromSuggestions(false);
  };

  const handleSelectTo = (place) => {
    updateDestination(place);
    setToQuery(place.name);
    setShowToSuggestions(false);
  };

  const handleClearFrom = () => {
    setFromQuery('');
    updateOrigin(null);
    setFromSuggestions([]);
    setShowFromSuggestions(false);
  };

  const handleClearTo = () => {
    setToQuery('');
    updateDestination(null);
    setToSuggestions([]);
    setShowToSuggestions(false);
  };

  // Helper to reverse-geocode and apply coordinates to "From" place
  const applyLocationCoordinates = async (lat, lng, nativePlaceName) => {
    setIsLocatingUser(true);
    const initialName = nativePlaceName || `Current Location (${lat.toFixed(4)}, ${lng.toFixed(4)})`;

    // Immediately set place name and map origin
    setFromQuery(initialName);
    updateOrigin({ name: initialName, lat, lng });

    // If native place name was provided directly from Expo Android location, we are done!
    if (nativePlaceName) {
      setIsLocatingUser(false);
      return;
    }

    try {
      const res = await axios.get(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
        {
          headers: {
            'Accept-Language': 'en',
            'User-Agent': 'SafeRoute-App/1.0',
          },
          timeout: 8000,
        }
      );

      let formattedName = initialName;
      if (res.data && res.data.display_name) {
        const parts = res.data.display_name.split(',').map((p) => p.trim());
        formattedName = parts.slice(0, 3).join(', ');
      }

      setFromQuery(formattedName);
      updateOrigin({ name: formattedName, lat, lng });
    } catch (err) {
      console.warn('[ReverseGeocode Error]', err);
    } finally {
      setIsLocatingUser(false);
    }
  };

  // Keep a ref to the latest applyLocationCoordinates to avoid stale closures in window callback
  const applyLocationRef = useRef(applyLocationCoordinates);
  useEffect(() => {
    applyLocationRef.current = applyLocationCoordinates;
  });

  // Register native mobile bridge callbacks
  useEffect(() => {
    // 1. Direct window callback
    window.__onNativeLocationReceived = (lat, lng, nativePlaceName) => {
      if (applyLocationRef.current) {
        applyLocationRef.current(lat, lng, nativePlaceName);
      }
    };
    window.__onNativeLocationError = (msg) => {
      setIsLocatingUser(false);
      alert(msg || 'Could not retrieve location from device.');
    };

    // 2. HTML5 / WebView postMessage listener
    const handleNativeMessage = (event) => {
      try {
        let data = event.data;
        if (typeof data === 'string') {
          data = JSON.parse(data);
        }
        if (data && data.type === 'LOCATION_SUCCESS') {
          if (applyLocationRef.current) {
            applyLocationRef.current(data.lat, data.lng, data.addressName);
          }
        }
      } catch (err) {}
    };

    window.addEventListener('message', handleNativeMessage);
    document.addEventListener('message', handleNativeMessage);

    return () => {
      delete window.__onNativeLocationReceived;
      delete window.__onNativeLocationError;
      window.removeEventListener('message', handleNativeMessage);
      document.removeEventListener('message', handleNativeMessage);
    };
  }, []);

  // "Use my location" button click handler
  const handleUseMyLocation = () => {
    setIsLocatingUser(true);
    setFromQuery('📍 Locating current position...');

    // If running inside React Native WebView (Expo Mobile App), use native bridge
    if (window.ReactNativeWebView) {
      window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'GET_LOCATION' }));
      return;
    }

    if (!navigator.geolocation) {
      setIsLocatingUser(false);
      alert('Geolocation is not supported by your browser.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        applyLocationCoordinates(position.coords.latitude, position.coords.longitude);
      },
      (err) => {
        setIsLocatingUser(false);
        alert('Could not retrieve location. Please check location permissions on your device.');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  // "Search Route" button click handler
  const handleSubmit = async (e) => {
    if (e) e.preventDefault();

    let currentFrom = fromPlace;
    let currentTo = toPlace;

    setIsLoadingRoute(true);
    try {
      // Auto-resolve "From" location if user typed text without selecting from dropdown
      if (!currentFrom && fromQuery.trim()) {
        const searchResults = await routeService.searchPlaces(fromQuery);
        if (searchResults && searchResults.length > 0) {
          currentFrom = searchResults[0];
          updateOrigin(currentFrom);
          setFromQuery(currentFrom.name);
        }
      }

      // Auto-resolve "To" location if user typed text without selecting from dropdown
      if (!currentTo && toQuery.trim()) {
        const searchResults = await routeService.searchPlaces(toQuery);
        if (searchResults && searchResults.length > 0) {
          currentTo = searchResults[0];
          updateDestination(currentTo);
          setToQuery(currentTo.name);
        }
      }

      if (!currentFrom || !currentTo) {
        alert('Please enter a valid starting location and destination.');
        setIsLoadingRoute(false);
        return;
      }

      const data = await routeService.suggestRoutes(currentFrom, currentTo);
      if (data && data.shortest && data.safest) {
        if (onRouteFound) {
          onRouteFound({
            shortest: data.shortest,
            safest: data.safest,
            origin: currentFrom,
            destination: currentTo,
            singleRouteOnly: !!data.singleRouteOnly,
          });
        }
      } else {
        alert('Could not calculate a route between these two locations. Please try another destination.');
      }
    } catch (err) {
      console.error('[SearchRoute Error]', err);
      alert('Failed to calculate route. Please try again.');
    } finally {
      setIsLoadingRoute(false);
    }
  };

  return (
    <div ref={containerRef} className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-5 border border-slate-100">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* FROM Field */}
        <div className="relative">
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">From (Starting Location)</label>
            <button
              type="button"
              onClick={handleUseMyLocation}
              disabled={isLocatingUser}
              className="text-xs font-medium text-purple-600 hover:text-purple-800 flex items-center space-x-1 transition-colors disabled:opacity-50"
            >
              {isLocatingUser ? (
                <>
                  <Loader2 className="w-3 h-3 animate-spin" />
                  <span>Locating...</span>
                </>
              ) : (
                <>
                  <span>📍</span>
                  <span>Use my location</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center bg-slate-50 border-l-4 border-l-[#6C3FC5] border border-slate-200 rounded-xl px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-purple-200 transition-all">
            <MapPin className="w-4 h-4 text-[#6C3FC5] mr-2.5 flex-shrink-0" />
            <input
              type="text"
              value={fromQuery}
              onChange={handleFromChange}
              onFocus={() => fromSuggestions.length > 0 && setShowFromSuggestions(true)}
              placeholder="Search starting location..."
              className="bg-transparent border-none outline-none text-sm text-slate-800 w-full placeholder-slate-400"
            />
            {fromQuery && (
              <button
                type="button"
                onClick={handleClearFrom}
                className="p-1 hover:bg-slate-200 rounded-full text-slate-400 hover:text-slate-600 transition-colors ml-1"
                title="Clear starting location"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* FROM Suggestions Dropdown */}
          {showFromSuggestions && fromSuggestions.length > 0 && (
            <ul className="absolute left-0 right-0 top-[68px] bg-white border border-slate-200 rounded-xl shadow-lg z-50 max-h-48 overflow-y-auto divide-y divide-slate-100 animate-fadeIn">
              {fromSuggestions.map((place, idx) => (
                <li
                  key={`from_${idx}`}
                  onClick={() => handleSelectFrom(place)}
                  className="py-2.5 px-3.5 text-sm text-slate-700 hover:bg-purple-50 cursor-pointer transition-colors flex items-start space-x-2"
                >
                  <MapPin className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                  <span className="line-clamp-2">{place.name}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* TO Field */}
        <div className="relative">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">To (Destination)</label>
          <div className="flex items-center bg-slate-50 border-l-4 border-l-[#00BFA5] border border-slate-200 rounded-xl px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-teal-200 transition-all">
            <Navigation className="w-4 h-4 text-[#00BFA5] mr-2.5 flex-shrink-0" />
            <input
              type="text"
              value={toQuery}
              onChange={handleToChange}
              onFocus={() => toSuggestions.length > 0 && setShowToSuggestions(true)}
              placeholder="Search destination location..."
              className="bg-transparent border-none outline-none text-sm text-slate-800 w-full placeholder-slate-400"
            />
            {toQuery && (
              <button
                type="button"
                onClick={handleClearTo}
                className="p-1 hover:bg-slate-200 rounded-full text-slate-400 hover:text-slate-600 transition-colors ml-1"
                title="Clear destination"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* TO Suggestions Dropdown */}
          {showToSuggestions && toSuggestions.length > 0 && (
            <ul className="absolute left-0 right-0 top-[68px] bg-white border border-slate-200 rounded-xl shadow-lg z-50 max-h-48 overflow-y-auto divide-y divide-slate-100 animate-fadeIn">
              {toSuggestions.map((place, idx) => (
                <li
                  key={`to_${idx}`}
                  onClick={() => handleSelectTo(place)}
                  className="py-2.5 px-3.5 text-sm text-slate-700 hover:bg-purple-50 cursor-pointer transition-colors flex items-start space-x-2"
                >
                  <Navigation className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="line-clamp-2">{place.name}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Search Route Button */}
        <button
          type="submit"
          disabled={isLoadingRoute}
          className="w-full bg-[#6C3FC5] hover:bg-[#5b33ab] text-white font-bold text-sm py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 disabled:opacity-60"
        >
          {isLoadingRoute ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Finding Safest & Shortest Routes...</span>
            </>
          ) : (
            <>
              <Search className="w-4 h-4" />
              <span>Search Route</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
