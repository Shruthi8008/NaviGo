const express = require('express');
const router = express.Router();
const { getNearbyBunks } = require('../controllers/petrolController');

// GET /api/petrol/nearby
router.get('/nearby', getNearbyBunks);

module.exports = router;
