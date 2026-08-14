const resolveHostUrl = (envUrl, defaultPath = '') => {
  if (
    typeof window !== 'undefined' &&
    window.location.hostname !== 'localhost' &&
    window.location.hostname !== '127.0.0.1'
  ) {
    if (envUrl && envUrl.includes('localhost')) {
      return envUrl.replace('localhost', window.location.hostname);
    }
    return `${window.location.protocol}//${window.location.hostname}:5000${defaultPath}`;
  }
  return envUrl || `http://localhost:5000${defaultPath}`;
};

export const API_URL = resolveHostUrl(import.meta.env.VITE_API_URL, '/api');
export const SOCKET_URL = resolveHostUrl(import.meta.env.VITE_SOCKET_URL, '');

export const NOMINATIM_URL = import.meta.env.VITE_NOMINATIM_URL || 'https://nominatim.openstreetmap.org';
export const NOMINATIM_USER_AGENT = import.meta.env.VITE_NOMINATIM_USER_AGENT || 'NaviGo-App/1.0';
export const NOMINATIM_COUNTRY = import.meta.env.VITE_NOMINATIM_COUNTRY || 'in';

export const MAP_TILE_URL = import.meta.env.VITE_MAP_TILE_URL || 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
export const MAP_ATTRIBUTION = import.meta.env.VITE_MAP_ATTRIBUTION || '© OpenStreetMap contributors';
export const MAP_DEFAULT_CENTER = [
  parseFloat(import.meta.env.VITE_MAP_DEFAULT_LAT || '20.5937'),
  parseFloat(import.meta.env.VITE_MAP_DEFAULT_LNG || '78.9629'),
];
export const MAP_DEFAULT_ZOOM = parseInt(import.meta.env.VITE_MAP_DEFAULT_ZOOM || '5', 10);

export const SEARCH_DEBOUNCE_MS = parseInt(import.meta.env.VITE_SEARCH_DEBOUNCE_MS || '400', 10);
export const SEARCH_MIN_CHARS = parseInt(import.meta.env.VITE_SEARCH_MIN_CHARS || '3', 10);

export const ROUTE_COLORS = {
  shortest: import.meta.env.VITE_ROUTE_SHORTEST_COLOR || '#F39C12',
  safest: import.meta.env.VITE_ROUTE_SAFEST_COLOR || '#2ECC71',
};

export const SAFETY_COLORS = {
  Safe: import.meta.env.VITE_COLOR_SAFE || '#2ECC71',
  Moderate: import.meta.env.VITE_COLOR_MODERATE || '#F39C12',
  Risky: import.meta.env.VITE_COLOR_RISKY || '#E74C3C',
};

export const BRAND_COLORS = {
  primary: import.meta.env.VITE_COLOR_PRIMARY || '#6C3FC5',
  secondary: import.meta.env.VITE_COLOR_SECONDARY || '#00BFA5',
};
