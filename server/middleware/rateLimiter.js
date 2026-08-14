const rateLimit = require('express-rate-limit');

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // max 20 requests per 15 min window
  message: {
    success: false,
    message: 'Too many authentication attempts, please try again after 15 minutes',
    error: 'RATE_LIMIT_EXCEEDED',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

const apiLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 100,
  message: {
    success: false,
    message: 'Too many requests, please slow down',
    error: 'RATE_LIMIT_EXCEEDED',
  },
});

module.exports = { authLimiter, apiLimiter };
