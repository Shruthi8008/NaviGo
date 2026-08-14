import axios from 'axios';

// API Base URL configured via env or active host IP fallback
const BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://172.23.50.66:5000/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export default api;
