module.exports = {
  // Server
  PORT: process.env.PORT || 5000,

  // Database
  MONGO_URI: process.env.MONGO_URI,
  REDIS_URL: process.env.REDIS_URL,

  // Auth
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '15m',
  JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN || '7d',

  // External APIs
  OSRM_BASE_URL: process.env.OSRM_BASE_URL || 'http://router.project-osrm.org',
  NOMINATIM_BASE_URL: process.env.NOMINATIM_BASE_URL || 'https://nominatim.openstreetmap.org',
  NOMINATIM_USER_AGENT: process.env.NOMINATIM_USER_AGENT || 'SafeRoute-App/1.0',
  NOMINATIM_COUNTRY_CODE: process.env.NOMINATIM_COUNTRY_CODE || 'in',

  // App limits
  MAX_EMERGENCY_CONTACTS: parseInt(process.env.MAX_EMERGENCY_CONTACTS, 10) || 5,
  FEEDBACK_PAGE_LIMIT: parseInt(process.env.FEEDBACK_PAGE_LIMIT, 10) || 10,
  ROUTE_CACHE_TTL: parseInt(process.env.ROUTE_CACHE_TTL, 10) || 300,
  SAFETY_SCORE_CACHE_TTL: parseInt(process.env.SAFETY_SCORE_CACHE_TTL, 10) || 600,

  // Rate limiting
  SOS_RATE_LIMIT_WINDOW: parseInt(process.env.SOS_RATE_LIMIT_WINDOW, 10) || 900000,
  SOS_RATE_LIMIT_MAX: parseInt(process.env.SOS_RATE_LIMIT_MAX, 10) || 5,
  AUTH_RATE_LIMIT_WINDOW: parseInt(process.env.AUTH_RATE_LIMIT_WINDOW, 10) || 900000,
  AUTH_RATE_LIMIT_MAX: parseInt(process.env.AUTH_RATE_LIMIT_MAX, 10) || 10,

  // Map defaults (used in API responses)
  DEFAULT_MAP_LAT: parseFloat(process.env.DEFAULT_MAP_LAT) || 20.5937,
  DEFAULT_MAP_LNG: parseFloat(process.env.DEFAULT_MAP_LNG) || 78.9629,
  DEFAULT_MAP_ZOOM: parseInt(process.env.DEFAULT_MAP_ZOOM, 10) || 5,

  // User roles
  ROLES: {
    USER: 'user',
    ADMIN: 'admin',
  },
};
