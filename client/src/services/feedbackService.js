import api from './api';

export const feedbackService = {
  async submitFeedback(data) {
    const response = await api.post('/feedback', data);
    return response.data;
  },

  async getRouteFeedback(routeId) {
    const response = await api.get(`/feedback/route/${routeId}`);
    return response.data;
  },

  async markHelpful(feedbackId) {
    const response = await api.patch(`/feedback/${feedbackId}/helpful`);
    return response.data;
  },
};
