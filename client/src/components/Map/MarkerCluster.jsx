import React, { useEffect, useState } from 'react';
import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { safetyService } from '../../services/safetyService';
import { useRouteContext } from '../../context/RouteContext';

const incidentIcon = L.divIcon({
  className: 'custom-div-icon',
  html: `<div style="background:linear-gradient(135deg, #E74C3C, #C0392B); width:24px; height:24px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:2px solid white; box-shadow:0 4px 12px rgba(231,76,60,0.6); color:white; font-size:12px; font-weight:extrabold;">!</div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

export default function MarkerCluster() {
  const { overlays } = useRouteContext();
  const [incidents, setIncidents] = useState([]);

  useEffect(() => {
    safetyService.getIncidents().then((res) => {
      if (res && res.data) setIncidents(res.data);
    });
  }, []);

  if (!overlays.incidents || !incidents || incidents.length === 0) return null;

  return (
    <>
      {incidents.map((inc) => {
        if (!inc.location || !inc.location.coordinates) return null;
        const [lng, lat] = inc.location.coordinates;

        return (
          <Marker key={inc._id} position={[lat, lng]} icon={incidentIcon}>
            <Popup>
              <div className="p-2 space-y-1 text-xs">
                <div className="font-bold text-rose-400 uppercase tracking-wide">
                  ⚠️ {inc.type.replace('_', ' ')}
                </div>
                <div className="text-white font-medium">{inc.address}</div>
                <div className="text-[#9898B0]">{inc.description}</div>
                <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] text-gray-400">
                  <span>Status: {inc.status}</span>
                  <span>👍 {inc.upvotes} verified</span>
                </div>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </>
  );
}
