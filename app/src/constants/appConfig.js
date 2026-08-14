export const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000/api';
export const SOCKET_URL = process.env.EXPO_PUBLIC_SOCKET_URL || 'http://localhost:5000';
export const NOMINATIM_URL = process.env.EXPO_PUBLIC_NOMINATIM_URL || 'https://nominatim.openstreetmap.org';
export const NOMINATIM_COUNTRY = process.env.EXPO_PUBLIC_NOMINATIM_COUNTRY || 'in';
export const NOMINATIM_USER_AGENT = process.env.EXPO_PUBLIC_NOMINATIM_USER_AGENT || 'SafeRoute-App/1.0';

export const MAP_DEFAULT_REGION = {
  latitude: parseFloat(process.env.EXPO_PUBLIC_MAP_DEFAULT_LAT || '20.5937'),
  longitude: parseFloat(process.env.EXPO_PUBLIC_MAP_DEFAULT_LNG || '78.9629'),
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

export const SEARCH_DEBOUNCE_MS = parseInt(process.env.EXPO_PUBLIC_SEARCH_DEBOUNCE_MS || '400', 10);
export const SEARCH_MIN_CHARS = parseInt(process.env.EXPO_PUBLIC_SEARCH_MIN_CHARS || '3', 10);

export const ROUTE_COLORS = {
  shortest: process.env.EXPO_PUBLIC_ROUTE_SHORTEST_COLOR || '#F39C12',
  safest: process.env.EXPO_PUBLIC_ROUTE_SAFEST_COLOR || '#2ECC71',
};

export const SAFETY_COLORS = {
  Safe: process.env.EXPO_PUBLIC_COLOR_SAFE || '#2ECC71',
  Moderate: process.env.EXPO_PUBLIC_COLOR_MODERATE || '#F39C12',
  Risky: process.env.EXPO_PUBLIC_COLOR_RISKY || '#E74C3C',
};
