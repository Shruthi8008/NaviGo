const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const { suggestRoutes, getRouteDetails, saveRoute, getTripHistory } = require('../controllers/routeController');

const routeSuggestLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  message: {
    success: false,
    message: 'Too many route requests from this IP, please try again in a minute.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

router.post('/suggest', routeSuggestLimiter, suggestRoutes);
router.get('/history', getTripHistory);
router.get('/:routeId', getRouteDetails);
router.post('/save', saveRoute);

module.exports = router;
