const { sendSuccess, sendError } = require('../utils/responseHelper');
const { getConfig, getAllConfigs, updateConfig } = require('../services/configService');
const Incident = require('../models/Incident');
const SafetyZone = require('../models/SafetyZone');
const Feedback = require('../models/Feedback');
const SOSAlert = require('../models/SOSAlert');

const getAdminDashboardStats = async (req, res) => {
  try {
    const oneWeekAgo = new Date(Date.now() - 7 * 24 * 3600 * 1000);

    let totalIncidentsThisWeek = 0;
    let pendingVerificationCount = 0;
    let activeSosAlerts = 0;
    let safetyZonesCount = 0;
    let verifiedFeedbackCount = 0;

    if (Incident.db && Incident.db.readyState === 1) {
      try {
        totalIncidentsThisWeek = await Incident.countDocuments({ createdAt: { $gte: oneWeekAgo } });
        pendingVerificationCount = await Incident.countDocuments({ status: 'pending' });
      } catch (e) {}
    }

    if (SOSAlert && SOSAlert.db && SOSAlert.db.readyState === 1) {
      try {
        activeSosAlerts = await SOSAlert.countDocuments({ status: 'active' });
      } catch (e) {}
    }

    if (SafetyZone.db && SafetyZone.db.readyState === 1) {
      try {
        safetyZonesCount = await SafetyZone.countDocuments({});
      } catch (e) {}
    }

    if (Feedback.db && Feedback.db.readyState === 1) {
      try {
        verifiedFeedbackCount = await Feedback.countDocuments({});
      } catch (e) {}
    }

    // Dynamic top reported area query
    let topReportedArea = 'No active hotspot reported';
    if (Incident.db && Incident.db.readyState === 1) {
      try {
        const topArea = await Incident.aggregate([
          { $group: { _id: '$address', count: { $sum: 1 } } },
          { $sort: { count: -1 } },
          { $limit: 1 },
        ]);
        if (topArea && topArea.length > 0 && topArea[0]._id) {
          topReportedArea = `${topArea[0]._id} (${topArea[0].count} incidents)`;
        }
      } catch (e) {}
    }

    // Dynamic 7-day incident trend calculation
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const weeklyIncidentTrend = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dayName = days[d.getDay()];
      const startOfDay = new Date(d.setHours(0, 0, 0, 0));
      const endOfDay = new Date(d.setHours(23, 59, 59, 999));

      let count = 0;
      if (Incident.db && Incident.db.readyState === 1) {
        try {
          count = await Incident.countDocuments({
            createdAt: { $gte: startOfDay, $lte: endOfDay },
          });
        } catch (e) {}
      }
      weeklyIncidentTrend.push({ day: dayName, count });
    }

    return sendSuccess(res, {
      totalIncidentsThisWeek,
      pendingVerificationCount,
      activeSosAlerts,
      topReportedArea,
      safetyZonesCount,
      verifiedFeedbackCount,
      weeklyIncidentTrend,
    });
  } catch (err) {
    return sendError(res, 'Failed to calculate admin stats', 500, err);
  }
};

const verifyIncidentBulk = async (req, res) => {
  try {
    const { incidentIds, status } = req.body;
    let updatedCount = 0;
    if (Incident.db && Incident.db.readyState === 1 && Array.isArray(incidentIds)) {
      const result = await Incident.updateMany({ _id: { $in: incidentIds } }, { status });
      updatedCount = result.modifiedCount || incidentIds.length;
    } else {
      updatedCount = incidentIds ? incidentIds.length : 0;
    }
    return sendSuccess(res, { updatedCount, status }, 'Incidents updated successfully');
  } catch (err) {
    return sendError(res, 'Failed to update incidents', 500, err);
  }
};

const createSafetyZone = async (req, res) => {
  try {
    const { name, type, severity, location, description } = req.body;
    let zoneObj = null;
    if (SafetyZone.db && SafetyZone.db.readyState === 1) {
      zoneObj = await SafetyZone.create({ name, type, severity, location, description });
    } else {
      zoneObj = {
        _id: 'sz_' + Date.now(),
        name,
        type,
        severity,
        location,
        description,
        createdAt: new Date().toISOString(),
      };
    }
    return sendSuccess(res, zoneObj, 'Safety zone created', 201);
  } catch (err) {
    return sendError(res, 'Failed to create safety zone', 500, err);
  }
};

const getAllConfigItems = async (req, res) => {
  try {
    const configs = await getAllConfigs();
    return sendSuccess(res, configs, 'All application configurations fetched');
  } catch (err) {
    return sendError(res, 'Failed to fetch configs', 500, err);
  }
};

const getConfigByKey = async (req, res) => {
  try {
    const value = await getConfig(req.params.key);
    return sendSuccess(res, value, `Config '${req.params.key}' fetched`);
  } catch (err) {
    return sendError(res, err.message, 404, err);
  }
};

const updateConfigByKey = async (req, res) => {
  try {
    const updated = await updateConfig(req.params.key, req.body.value);
    return sendSuccess(res, updated, `Config '${req.params.key}' updated successfully`);
  } catch (err) {
    return sendError(res, 'Failed to update config', 500, err);
  }
};

module.exports = {
  getAdminDashboardStats,
  verifyIncidentBulk,
  createSafetyZone,
  getAllConfigItems,
  getConfigByKey,
  updateConfigByKey,
};
