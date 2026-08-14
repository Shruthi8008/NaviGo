import axios from 'axios';
import api from './api';
import {
  API_URL,
  NOMINATIM_URL,
  NOMINATIM_USER_AGENT,
  NOMINATIM_COUNTRY,
  SEARCH_DEBOUNCE_MS,
  SEARCH_MIN_CHARS,
} from '../constants/appConfig';

let debounceTimer = null;

export const routeService = {
  /**
   * Search places via OpenStreetMap Nominatim API with dynamic debounce & min chars from appConfig
   */
  searchPlaces(query) {
    return new Promise((resolve) => {
      if (debounceTimer) {
        clearTimeout(debounceTimer);
      }

      if (!query || query.trim().length < SEARCH_MIN_CHARS) {
        return resolve([]);
      }

      debounceTimer = setTimeout(async () => {
        try {
          const res = await fetch(
            `${NOMINATIM_URL}/search?q=${encodeURIComponent(query)}&format=json&limit=5&countrycodes=${NOMINATIM_COUNTRY}&addressdetails=1`,
            {
              headers: {
                'Accept-Language': 'en',
                'User-Agent': NOMINATIM_USER_AGENT,
              },
            }
          );
          const data = await res.json();
          if (Array.isArray(data)) {
            const results = data.map((p) => ({
              name: p.display_name,
              shortName: p.display_name.split(',')[0],
              lat: parseFloat(p.lat),
              lng: parseFloat(p.lon),
            }));
            resolve(results);
          } else {
            resolve([]);
          }
        } catch (err) {
          console.warn('[RouteService searchPlaces Warning]', err.message);
          resolve([]);
        }
      }, SEARCH_DEBOUNCE_MS);
    });
  },

  /**
   * POST /api/routes/suggest -> returns route suggestions
   */
  async suggestRoutes(origin, destination) {
    const response = await api.post('/routes/suggest', { origin, destination });
    if (response.data && response.data.data) {
      return {
        ...response.data.data,
        singleRouteOnly: !!response.data.singleRouteOnly,
      };
    }
    return response.data;
  },

  /**
   * Reverse geocode coordinates to location name
   */
  async reverseGeocode(lat, lng) {
    try {
      const res = await fetch(
        `${NOMINATIM_URL}/reverse?lat=${lat}&lon=${lng}&format=json`,
        {
          headers: {
            'Accept-Language': 'en',
            'User-Agent': NOMINATIM_USER_AGENT,
          },
        }
      );
      const data = await res.json();
      return {
        name: data.display_name || `Location (${lat.toFixed(4)}, ${lng.toFixed(4)})`,
        lat,
        lng,
      };
    } catch (err) {
      return {
        name: `Location (${lat.toFixed(4)}, ${lng.toFixed(4)})`,
        lat,
        lng,
      };
    }
  },

  // Alias for backward compatibility
  async getSuggestedRoutes(origin, destination) {
    return this.suggestRoutes(origin, destination);
  },
};

export const searchPlaces = routeService.searchPlaces;
export const suggestRoutes = routeService.suggestRoutes;
export const reverseGeocode = routeService.reverseGeocode;
