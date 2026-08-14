import React, { createContext, useContext, useState } from 'react';

const RouteContext = createContext();

export const RouteProvider = ({ children }) => {
  const [origin, setOrigin] = useState({
    name: 'My Location',
    lat: null,
    lng: null,
  });

  const [destination, setDestination] = useState({
    name: '',
    lat: null,
    lng: null,
  });

  const [routes, setRoutes] = useState([]);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [travelMode, setTravelMode] = useState('driving');
  const [isLoadingRoutes, setIsLoadingRoutes] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);

  // Overlay layer visibility toggles
  const [overlays, setOverlays] = useState({
    crime: true,
    cctv: true,
    lighting: true,
    police: true,
    accidents: true,
    incidents: true,
  });

  const toggleOverlay = (key) => {
    setOverlays((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <RouteContext.Provider
      value={{
        origin,
        setOrigin,
        destination,
        setDestination,
        routes,
        setRoutes,
        selectedRoute,
        setSelectedRoute,
        travelMode,
        setTravelMode,
        isLoadingRoutes,
        setIsLoadingRoutes,
        isNavigating,
        setIsNavigating,
        overlays,
        toggleOverlay,
      }}
    >
      {children}
    </RouteContext.Provider>
  );
};

export const useRouteContext = () => useContext(RouteContext);
