import api from './api';

export const safetyService = {
  async getSafetyZones() {
    const response = await api.get('/safety/zones');
    return response.data;
  },

  async getIncidents() {
    const response = await api.get('/safety/incidents');
    return response.data;
  },

  async reportIncident(data) {
    const response = await api.post('/safety/incidents', data);
    return response.data;
  },

  async calculateScore(coordinates) {
    const response = await api.post('/safety/score', { coordinates });
    return response.data;
  },
};
