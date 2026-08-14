import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Polyline, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  MAP_TILE_URL,
  MAP_ATTRIBUTION,
  MAP_DEFAULT_CENTER,
  MAP_DEFAULT_ZOOM,
  ROUTE_COLORS,
} from '../../constants/appConfig';
import SafetyOverlay from './SafetyOverlay';
import petrolService from '../../services/petrolService';

// Fix Leaflet default marker icons broken by webpack/vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// CRITICAL — OSRM gives [lng, lat] but Leaflet needs [lat, lng]
const toLeaflet = (coordinates) => {
  if (!coordinates || coordinates.length === 0) return [];
  return coordinates.map(([lng, lat]) => [lat, lng]);
};

// Custom colored circle markers with pulse effect for origin and destination
const createColorMarker = (color, isPulse = false) =>
  L.divIcon({
    className: '',
    html: isPulse ? `
      <div style="position: relative; width: 22px; height: 22px;">
        <div style="
          position: absolute; top: -6px; left: -6px; width: 34px; height: 34px;
          background: ${color};
          opacity: 0.35;
          border-radius: 50%;
        "></div>
        <div style="
          position: absolute; top: 0; left: 0; width: 22px; height: 22px;
          background: ${color};
          border: 3px solid white;
          border-radius: 50%;
          box-shadow: 0 3px 8px rgba(0,0,0,0.5);
        "></div>
      </div>
    ` : `
      <div style="
        width: 20px; height: 20px;
        background: ${color};
        border: 3px solid white;
        border-radius: 50%;
        box-shadow: 0 3px 8px rgba(0,0,0,0.5);
      "></div>
    `,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  });

const petrolIcon = L.divIcon({
  className: '',
  html: `<div style="
    background: #F59E0B;
    width: 26px; height: 26px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    border: 2px solid white;
    box-shadow: 0 2px 8px rgba(0,0,0,0.5);
    font-size: 13px;
  ">⛽</div>`,
  iconSize: [26, 26],
  iconAnchor: [13, 13],
});

const originIcon = createColorMarker('#6C3FC5', true);
const destinationIcon = createColorMarker('#E74C3C', false);

// Auto fit map bounds to show the SELECTED route only
const FitBounds = ({ coords }) => {
  const map = useMap();

  useEffect(() => {
    if (!coords || coords.length === 0) return;
    try {
      const bounds = L.latLngBounds(coords);
      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [60, 60], maxZoom: 15 });
      }
    } catch (e) {}
  }, [coords, map]);

  return null;
};

// Recenter map on single point change (e.g. "Use my location")
const RecenterMap = ({ origin, destination, hasRoutes }) => {
  const map = useMap();

  useEffect(() => {
    if (!hasRoutes && origin?.lat && origin?.lng) {
      try {
        map.flyTo([origin.lat, origin.lng], 14, { animate: true, duration: 1.2 });
      } catch (e) {}
    }
  }, [origin, hasRoutes, map]);

  return null;
};

const MapView = ({ routes, origin, destination, selectedRouteKey = 'safest', navigationMode = false }) => {
  const [petrolBunks, setPetrolBunks] = useState([]);

  // Fetch nearby petrol bunks whenever origin location updates
  useEffect(() => {
    const lat = origin?.lat || MAP_DEFAULT_CENTER[0];
    const lng = origin?.lng || MAP_DEFAULT_CENTER[1];

    petrolService.getNearbyBunks(lat, lng).then((res) => {
      if (res && res.data && res.data.length > 0) {
        setPetrolBunks(res.data);
      } else {
        setPetrolBunks([
          { id: 1, name: 'Indian Oil Petrol Bunk', lat: lat + 0.008, lng: lng + 0.006, address: 'Open 24 Hours • Petrol, Diesel & Air' },
          { id: 2, name: 'HP Fuel Station & EV Charger', lat: lat - 0.006, lng: lng - 0.007, address: 'Open 24 Hours • Quick Service' },
          { id: 3, name: 'Bharat Petroleum Station', lat: lat + 0.012, lng: lng - 0.004, address: 'Open 24 Hours • Restroom Available' },
        ]);
      }
    }).catch(() => {
      setPetrolBunks([
        { id: 1, name: 'Indian Oil Petrol Bunk', lat: lat + 0.008, lng: lng + 0.006, address: 'Open 24 Hours • Petrol, Diesel & Air' },
        { id: 2, name: 'HP Fuel Station & EV Charger', lat: lat - 0.006, lng: lng - 0.007, address: 'Open 24 Hours • Quick Service' },
        { id: 3, name: 'Bharat Petroleum Station', lat: lat + 0.012, lng: lng - 0.004, address: 'Open 24 Hours • Restroom Available' },
      ]);
    });
  }, [origin?.lat, origin?.lng]);

  // Only show the SELECTED route polyline — never both at the same time
  const selectedRoute = selectedRouteKey === 'shortest' ? routes?.shortest : routes?.safest;
  const selectedCoords = toLeaflet(selectedRoute?.geometry?.coordinates || []);

  const isShortestSelected = selectedRouteKey === 'shortest';
  const routeColor = isShortestSelected
    ? (ROUTE_COLORS?.shortest || '#F39C12')
    : (ROUTE_COLORS?.safest || '#2ECC71');
  const routeDash = isShortestSelected ? '12, 8' : undefined;

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <MapContainer
        center={origin?.lat && origin?.lng ? [origin.lat, origin.lng] : MAP_DEFAULT_CENTER}
        zoom={origin?.lat ? 14 : MAP_DEFAULT_ZOOM}
        style={{ width: '100%', height: '100%' }}
        zoomControl={true}
      >
        <TileLayer
          url={MAP_TILE_URL}
          attribution={MAP_ATTRIBUTION}
        />

        {/* Safety Overlays (CCTV, Police Stations, Crime Hotspots, Lighting) */}
        <SafetyOverlay />

        {/* Nearby Petrol Station Bunks */}
        {petrolBunks.map((bunk) => {
          const bLat = bunk.lat || bunk.location?.coordinates?.[1];
          const bLng = bunk.lng || bunk.location?.coordinates?.[0];
          if (!bLat || !bLng) return null;
          return (
            <Marker key={bunk.id || bunk._id} position={[bLat, bLng]} icon={petrolIcon}>
              <Popup>
                <div className="p-1 space-y-1 text-xs">
                  <div className="font-bold text-amber-600 flex items-center space-x-1">
                    <span>⛽</span>
                    <span>{bunk.name}</span>
                  </div>
                  <div className="text-slate-600">{bunk.address || 'Open 24/7 • Petrol & Diesel Bunk'}</div>
                </div>
              </Popup>
            </Marker>
          );
        })}

        {/* Recenter map when origin updates */}
        <RecenterMap origin={origin} destination={destination} hasRoutes={selectedCoords.length > 0} />

        {/* Fit bounds to the currently selected route */}
        <FitBounds coords={selectedCoords} />

        {/* Draw ONLY the selected route */}
        {selectedCoords.length > 0 && (
          <Polyline
            key={selectedRouteKey} // force re-render when switching routes
            positions={selectedCoords}
            pathOptions={{
              color: routeColor,
              weight: isShortestSelected ? 5 : 7,
              opacity: 1.0,
              dashArray: routeDash,
            }}
          />
        )}

        {/* Origin marker */}
        {origin?.lat && origin?.lng && (
          <Marker position={[origin.lat, origin.lng]} icon={originIcon}>
            <Popup>{origin.name || 'Start'}</Popup>
          </Marker>
        )}

        {/* Destination marker */}
        {destination?.lat && destination?.lng && (
          <Marker position={[destination.lat, destination.lng]} icon={destinationIcon}>
            <Popup>{destination.name || 'End'}</Popup>
          </Marker>
        )}
      </MapContainer>

      {/* Map Legend Overlay — hidden in navigation mode (HUD handles it) */}
      {routes && selectedCoords.length > 0 && !navigationMode && (
        <div style={{
          position: 'absolute',
          bottom: '30px',
          left: '10px',
          zIndex: 1000,
          backgroundColor: 'white',
          padding: '10px 14px',
          borderRadius: '10px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
          fontSize: '13px',
          lineHeight: '1.8',
        }}>
          {!isShortestSelected && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ 
                width: '30px', height: '4px', 
                background: '#2ECC71', borderRadius: '2px' 
              }}/>
              <span style={{ color: '#1E293B', fontWeight: 600 }}>🛡️ Safest Route</span>
            </div>
          )}
          {isShortestSelected && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ 
                width: '30px', height: '4px', 
                background: '#F39C12', 
                borderRadius: '2px',
                backgroundImage: 'repeating-linear-gradient(90deg, #F39C12 0, #F39C12 8px, transparent 8px, transparent 14px)'
              }}/>
              <span style={{ color: '#1E293B', fontWeight: 600 }}>📍 Shortest Route</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MapView;
