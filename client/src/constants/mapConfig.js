export const DEFAULT_CENTER = [13.0694, 80.1948]; // Default Center (Koyambedu / Chennai / South Asia Hub)
export const DEFAULT_ZOOM = 12;
export const MIN_ZOOM = 3;
export const MAX_ZOOM = 19;

// Crisp, clear street navigation tile layer (CartoDB Voyager)
export const TILE_URL = 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
export const TILE_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';

export const ROUTE_COLORS = {
  safest: '#2ECC71',   // Green polyline
  fastest: '#3498DB',  // Blue polyline
  shortest: '#F39C12', // Amber polyline
};
