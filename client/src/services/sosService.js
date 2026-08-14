import api from './api';

export const sosService = {
  async triggerSOS(location, address) {
    const response = await api.post('/sos/trigger', { location, address });
    return response.data;
  },

  async getContacts() {
    const response = await api.get('/sos/contacts');
    return response.data;
  },

  async addContact(contactData) {
    const response = await api.post('/sos/contacts', contactData);
    return response.data;
  },

  async removeContact(contactId) {
    const response = await api.delete(`/sos/contacts/${contactId}`);
    return response.data;
  },
};
