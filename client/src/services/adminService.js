import api from './api';

export const adminService = {
  async getDashboardStats() {
    const response = await api.get('/admin/stats');
    return response.data;
  },

  async verifyIncidentsBulk(incidentIds, status = 'verified') {
    const response = await api.post('/admin/incidents/verify-bulk', { incidentIds, status });
    return response.data;
  },

  async createSafetyZone(zoneData) {
    const response = await api.post('/admin/zones', zoneData);
    return response.data;
  },
};
