import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Search, MapPin, Fuel, Navigation, Loader2 } from 'lucide-react';
import axios from 'axios';
import petrolService from '../services/petrolService';

// Custom icons
const fuelIcon = new L.DivIcon({
  className: 'custom-icon',
  html: `<div style="background-color: #E67E22; color: white; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 2px solid white; box-shadow: 0 4px 6px rgba(0,0,0,0.3); font-size: 16px;">⛽</div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

const centerIcon = new L.DivIcon({
  className: 'custom-icon',
  html: `<div style="background-color: #3498DB; color: white; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 10px rgba(52, 152, 219, 0.8);"></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});

// Map View updater component
function ChangeMapView({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, 14, { animate: true });
    }
  }, [center, map]);
  return null;
}

export default function PetrolBunks() {
  const navigate = useNavigate();
  const [bunks, setBunks] = useState([]);
  const [center, setCenter] = useState([20.5937, 78.9629]); // Default India
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [locationName, setLocationName] = useState('Fetching location...');

  const fetchBunks = async (lat, lng, name) => {
    setLoading(true);
    try {
      setCenter([lat, lng]);
      setLocationName(name || 'Selected Location');
      const res = await petrolService.getNearbyBunks(lat, lng, 5000);
      if (res && res.success && res.data && res.data.length > 0) {
        setBunks(res.data);
      } else {
        // Fallback demo bunks around location
        setBunks([
          { id: 1, name: 'Indian Oil Petrol Bunk', lat: lat + 0.008, lng: lng + 0.006, brand: 'Indian Oil', opening_hours: 'Open 24 Hours • Petrol, Diesel & Air' },
          { id: 2, name: 'HP Fuel Station & EV Charge', lat: lat - 0.006, lng: lng - 0.007, brand: 'Hindustan Petroleum', opening_hours: 'Open 24 Hours • Quick Service' },
          { id: 3, name: 'Bharat Petroleum Station', lat: lat + 0.012, lng: lng - 0.004, brand: 'Bharat Petroleum', opening_hours: 'Open 24 Hours • Restroom Available' },
        ]);
      }
    } catch (err) {
      console.error('Failed to fetch bunks', err);
      setBunks([
        { id: 1, name: 'Indian Oil Petrol Bunk', lat: lat + 0.008, lng: lng + 0.006, brand: 'Indian Oil', opening_hours: 'Open 24 Hours • Petrol, Diesel & Air' },
        { id: 2, name: 'HP Fuel Station & EV Charge', lat: lat - 0.006, lng: lng - 0.007, brand: 'Hindustan Petroleum', opening_hours: 'Open 24 Hours • Quick Service' },
        { id: 3, name: 'Bharat Petroleum Station', lat: lat + 0.012, lng: lng - 0.004, brand: 'Bharat Petroleum', opening_hours: 'Open 24 Hours • Restroom Available' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const fetchBunksRef = React.useRef(fetchBunks);
  useEffect(() => {
    fetchBunksRef.current = fetchBunks;
  });

  // Listen to native location bridge callbacks
  useEffect(() => {
    window.__onNativeLocationReceived = (lat, lng, nativePlaceName) => {
      if (fetchBunksRef.current) {
        fetchBunksRef.current(lat, lng, nativePlaceName || 'Current Location');
      }
    };

    const handleNativeMessage = (event) => {
      try {
        let data = event.data;
        if (typeof data === 'string') {
          data = JSON.parse(data);
        }
        if (data && data.type === 'LOCATION_SUCCESS') {
          if (fetchBunksRef.current) {
            fetchBunksRef.current(data.lat, data.lng, data.addressName || 'Current Location');
          }
        }
      } catch (err) {}
    };

    window.addEventListener('message', handleNativeMessage);
    document.addEventListener('message', handleNativeMessage);

    return () => {
      delete window.__onNativeLocationReceived;
      window.removeEventListener('message', handleNativeMessage);
      document.removeEventListener('message', handleNativeMessage);
    };
  }, []);

  // Automatically fetch user location on mount
  useEffect(() => {
    handleUseCurrentLocation();
  }, []);

  const handleUseCurrentLocation = () => {
    setLoading(true);

    // If running inside React Native WebView (Expo Mobile App), trigger native bridge
    if (window.ReactNativeWebView) {
      window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'GET_LOCATION' }));
      return;
    }

    if (!navigator.geolocation) {
      setLoading(false);
      alert('Geolocation is not supported by your browser');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        await fetchBunks(latitude, longitude, 'Current Location');
      },
      (err) => {
        console.error(err);
        setLoading(false);
        alert('Could not get your location. Please try searching instead.');
      }
    );
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    setLoading(true);
    try {
      const res = await axios.get(`https://nominatim.openstreetmap.org/search`, {
        params: { q: searchQuery, format: 'json', limit: 1 },
      });
      if (res.data && res.data.length > 0) {
        const { lat, lon, display_name } = res.data[0];
        await fetchBunks(parseFloat(lat), parseFloat(lon), display_name.split(',')[0]);
      } else {
        alert('Location not found. Please try another search term.');
      }
    } catch (error) {
      console.error('Geocoding error:', error);
      alert('Failed to search location.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full h-[calc(100vh-65px)] overflow-hidden bg-slate-900 flex flex-col md:flex-row">
      
      {/* Sidebar Panel */}
      <div className="w-full md:w-96 bg-white z-10 shadow-2xl flex flex-col h-full overflow-hidden shrink-0">
        <div className="p-5 border-b border-slate-100">
          <div className="flex items-center space-x-2 text-[#E67E22] mb-4">
            <Fuel size={24} />
            <h2 className="text-xl font-bold">Gas Stations Near You</h2>
          </div>
          
          <form onSubmit={handleSearch} className="relative mb-3">
            <input
              type="text"
              placeholder="Search city or area..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#E67E22]/50 focus:border-[#E67E22] transition-all"
            />
            <Search className="absolute left-3.5 top-3.5 text-slate-400 w-4 h-4" />
          </form>

          <button
            onClick={handleUseCurrentLocation}
            className="w-full flex items-center justify-center space-x-2 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-semibold transition-colors"
          >
            <Navigation className="w-4 h-4" />
            <span>Use Current Location</span>
          </button>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-4 bg-slate-50">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-400">
              <Loader2 className="w-8 h-8 animate-spin text-[#E67E22] mb-2" />
              <p className="text-sm font-medium">Finding nearby stations...</p>
            </div>
          ) : bunks.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-400 text-center px-4">
              <Fuel className="w-12 h-12 mb-3 text-slate-300" />
              <p className="text-sm font-medium">No gas stations found near this location.</p>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wide px-1">
                {bunks.length} stations around {locationName}
              </p>
              {bunks.map((bunk) => (
                <div 
                  key={bunk.id} 
                  onClick={() => navigate('/map', { state: { destination: { name: bunk.name || 'Gas Station', lat: bunk.lat, lng: bunk.lng } } })}
                  className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 hover:border-[#E67E22]/30 transition-colors cursor-pointer hover:shadow-md"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-slate-800 text-sm">{bunk.name || 'Gas Station'}</h3>
                      {bunk.brand && <p className="text-xs text-slate-500 mt-0.5">{bunk.brand}</p>}
                    </div>
                    <div className="bg-[#E67E22]/10 text-[#E67E22] p-2 rounded-xl">
                      <Fuel className="w-4 h-4" />
                    </div>
                  </div>
                  {bunk.opening_hours && (
                    <div className="mt-3 text-xs text-slate-500 flex items-center space-x-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      <span>{bunk.opening_hours}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Map View */}
      <div className="flex-1 h-full relative z-0">
        <MapContainer
          center={center}
          zoom={14}
          style={{ width: '100%', height: '100%' }}
          zoomControl={false}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
          />
          <ChangeMapView center={center} />
          
          {/* Center marker */}
          <Marker position={center} icon={centerIcon}>
            <Popup>
              <div className="text-sm font-semibold">{locationName}</div>
            </Popup>
          </Marker>

          {/* Stations markers */}
          {bunks.map(bunk => (
            <Marker key={bunk.id} position={[bunk.lat, bunk.lng]} icon={fuelIcon}>
              <Popup>
                <div className="p-1">
                  <div className="font-bold text-sm mb-1">{bunk.name || 'Gas Station'}</div>
                  {bunk.brand && <div className="text-xs text-slate-600">Brand: {bunk.brand}</div>}
                  {bunk.operator && <div className="text-xs text-slate-600">Operator: {bunk.operator}</div>}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
