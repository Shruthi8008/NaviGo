const express = require('express');
const router = express.Router();
const { getIncidentsList } = require('../controllers/incidentController');

router.get('/', getIncidentsList);

module.exports = router;
