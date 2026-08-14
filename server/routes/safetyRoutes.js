const express = require('express');
const router = express.Router();
const {
  getSafetyZones,
  getScoreForPolyline,
  getIncidents,
  reportIncident,
  updateIncidentStatus,
} = require('../controllers/safetyController');

router.get('/zones', getSafetyZones);
router.post('/score', getScoreForPolyline);
router.get('/incidents', getIncidents);
router.post('/incidents', reportIncident);
router.patch('/incidents/:id', updateIncidentStatus);

module.exports = router;
