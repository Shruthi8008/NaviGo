import React, { useEffect, useState } from 'react';
import { Polygon, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { useRouteContext } from '../../context/RouteContext';
import { safetyService } from '../../services/safetyService';

// Custom icons for safety overlays
const cctvIcon = L.divIcon({
  className: 'custom-div-icon',
  html: `<div style="background:#00BFA5; width:26px; height:26px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:2px solid white; box-shadow:0 0 8px rgba(0,191,165,0.8)">📹</div>`,
  iconSize: [26, 26],
  iconAnchor: [13, 13],
});

const policeIcon = L.divIcon({
  className: 'custom-div-icon',
  html: `<div style="background:#6C3FC5; width:28px; height:28px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:2px solid white; box-shadow:0 0 10px rgba(108,63,197,0.8)">👮</div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

export default function SafetyOverlay() {
  const { overlays } = useRouteContext();
  const [zones, setZones] = useState([]);

  useEffect(() => {
    safetyService.getSafetyZones().then((res) => {
      if (res && res.data) setZones(res.data);
    });
  }, []);

  if (!zones || zones.length === 0) return null;

  return (
    <>
      {zones.map((zone) => {
        const { type, location, name, description, severity } = zone;

        // 1. Crime Hotspots (Red Polygons)
        if (type === 'crime_hotspot' && overlays.crime && location.type === 'Polygon') {
          const positions = location.coordinates[0].map(([lng, lat]) => [lat, lng]);
          return (
            <Polygon
              key={zone._id}
              positions={positions}
              pathOptions={{
                color: '#E74C3C',
                fillColor: '#E74C3C',
                fillOpacity: 0.25,
                weight: 2,
              }}
            >
              <Popup>
                <div className="p-2 space-y-1 text-xs">
                  <div className="font-bold text-rose-400 flex items-center space-x-1">
                    <span>🚨</span>
                    <span>{name}</span>
                  </div>
                  <div className="text-[#9898B0]">{description}</div>
                  <div className="font-semibold text-rose-300">Severity: {severity.toUpperCase()}</div>
                </div>
              </Popup>
            </Polygon>
          );
        }

        // 2. Poor Lighting (Dark Grey Polygons)
        if (type === 'no_lighting' && overlays.lighting && location.type === 'Polygon') {
          const positions = location.coordinates[0].map(([lng, lat]) => [lat, lng]);
          return (
            <Polygon
              key={zone._id}
              positions={positions}
              pathOptions={{
                color: '#718096',
                fillColor: '#4A5568',
                fillOpacity: 0.35,
                weight: 2,
                dashArray: '4, 4',
              }}
            >
              <Popup>
                <div className="p-2 text-xs">
                  <div className="font-bold text-gray-300 flex items-center space-x-1">
                    <span>🔦</span>
                    <span>{name}</span>
                  </div>
                  <div className="text-gray-400">{description}</div>
                </div>
              </Popup>
            </Polygon>
          );
        }

        // 3. CCTV Zones (Blue Marker / Polygon)
        if (type === 'cctv_covered' && overlays.cctv && location.type === 'Polygon') {
          const positions = location.coordinates[0].map(([lng, lat]) => [lat, lng]);
          return (
            <Polygon
              key={zone._id}
              positions={positions}
              pathOptions={{
                color: '#00BFA5',
                fillColor: '#00BFA5',
                fillOpacity: 0.15,
                weight: 1.5,
              }}
            >
              <Popup>
                <div className="p-2 text-xs">
                  <div className="font-bold text-[#00BFA5] flex items-center space-x-1">
                    <span>📹</span>
                    <span>{name}</span>
                  </div>
                  <div className="text-[#9898B0]">{description}</div>
                </div>
              </Popup>
            </Polygon>
          );
        }

        // 4. Police Station Marker
        if (type === 'police_station' && overlays.police && location.type === 'Point') {
          const [lng, lat] = location.coordinates;
          return (
            <Marker key={zone._id} position={[lat, lng]} icon={policeIcon}>
              <Popup>
                <div className="p-2 text-xs">
                  <div className="font-bold text-purple-400 flex items-center space-x-1">
                    <span>👮</span>
                    <span>{name}</span>
                  </div>
                  <div className="text-[#9898B0]">{description}</div>
                </div>
              </Popup>
            </Marker>
          );
        }

        return null;
      })}
    </>
  );
}
