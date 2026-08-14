import api from './api';

const petrolService = {
  /**
   * Fetch nearby petrol bunks based on coordinates
   * @param {number} lat
   * @param {number} lng
   * @param {number} radius - Optional search radius (meters)
   */
  getNearbyBunks: async (lat, lng, radius = 5000) => {
    try {
      const response = await api.get('/petrol/nearby', {
        params: { lat, lng, radius },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching nearby petrol bunks:', error);
      throw error;
    }
  },
};

export default petrolService;
