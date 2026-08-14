import React from 'react';
import { Polyline, Popup, Marker } from 'react-leaflet';
import L from 'leaflet';
import { useRouteContext } from '../../context/RouteContext';
import { ROUTE_COLORS } from '../../constants/mapConfig';

function formatDuration(val) {
  const mins = typeof val === 'string' ? parseInt(val) : (val || 0);
  if (mins <= 0) return '—';
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

export default function RouteLayer() {
  const { routes, selectedRoute, setSelectedRoute } = useRouteContext();

  if (!routes || routes.length === 0) return null;

  return (
    <>
      {routes.map((route) => {
        const isSelected = selectedRoute && selectedRoute.id === route.id;
        const isSafest = route.routeType === 'safest';

        let color = ROUTE_COLORS[route.routeType] || '#3498DB';
        let weight = isSelected ? 6 : 4;
        let opacity = isSelected ? 0.95 : 0.6;
        let dashArray = route.routeType === 'safest' ? null : '6, 8';

        return (
          <Polyline
            key={route.id}
            positions={route.polyline}
            pathOptions={{
              color,
              weight,
              opacity,
              dashArray,
            }}
            eventHandlers={{
              click: () => setSelectedRoute(route),
            }}
          >
            <Popup>
              <div className="p-2 space-y-1 text-xs">
                <div className="flex items-center space-x-1.5 font-bold">
                  <span>{route.icon}</span>
                  <span className="capitalize">{route.title}</span>
                </div>
                <div className="text-[#9898B0]">Distance: {route.distance}</div>
                <div className="text-[#9898B0]">Duration: {formatDuration(route.durationMin || route.duration)}</div>
                <div className="font-bold flex items-center space-x-1">
                  <span>Safety Score:</span>
                  <span
                    className={
                      route.safetyScore >= 80
                        ? 'text-emerald-400'
                        : route.safetyScore >= 60
                        ? 'text-amber-400'
                        : 'text-rose-400'
                    }
                  >
                    {route.safetyScore}/100
                  </span>
                </div>
              </div>
            </Popup>
          </Polyline>
        );
      })}
    </>
  );
}
