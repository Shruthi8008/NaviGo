const express = require('express');
const router = express.Router();
const {
  getAdminDashboardStats,
  verifyIncidentBulk,
  createSafetyZone,
  getAllConfigItems,
  getConfigByKey,
  updateConfigByKey,
} = require('../controllers/adminController');

router.get('/stats', getAdminDashboardStats);
router.post('/incidents/verify-bulk', verifyIncidentBulk);
router.post('/zones', createSafetyZone);

// AppConfig Management Endpoints
router.get('/config', getAllConfigItems);
router.get('/config/:key', getConfigByKey);
router.patch('/config/:key', updateConfigByKey);

module.exports = router;
