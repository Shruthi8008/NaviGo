const Incident = require('../models/Incident');
const { sendSuccess, sendError } = require('../utils/responseHelper');
const { getConfig } = require('../services/configService');

const getIncidentsList = async (req, res) => {
  try {
    const pagination = await getConfig('pagination');
    const limit = parseInt(req.query.limit, 10) || pagination.incidents_limit || 20;

    let incidents = [];
    if (Incident.db && Incident.db.readyState === 1) {
      incidents = await Incident.find({}).sort({ createdAt: -1 }).limit(limit);
    }
    return sendSuccess(res, incidents);
  } catch (err) {
    return sendError(res, 'Failed to fetch incidents', 500, err);
  }
};

const reportIncident = async (req, res) => {
  try {
    const { type, severity, description, address, location } = req.body;

    const incidentTypes = await getConfig('incident_types');
    const severities = await getConfig('incident_severities');

    if (type && !incidentTypes.includes(type)) {
      return sendError(res, `Invalid incident type: ${type}`, 400);
    }
    if (severity && !severities.includes(severity)) {
      return sendError(res, `Invalid severity: ${severity}`, 400);
    }

    let newIncident = null;
    if (Incident.db && Incident.db.readyState === 1) {
      newIncident = await Incident.create({
        type: type || 'other',
        severity: severity || 'medium',
        address: address || 'Current location',
        description: description || '',
        status: 'pending',
        location,
        user: req.user ? req.user.id : null,
      });
    } else {
      newIncident = {
        _id: 'inc_' + Date.now(),
        type: type || 'other',
        severity: severity || 'medium',
        address: address || 'Current location',
        description: description || '',
        status: 'pending',
        occurredAt: new Date().toISOString(),
        location,
      };
    }

    return sendSuccess(res, newIncident, 'Incident reported successfully', 201);
  } catch (err) {
    return sendError(res, 'Failed to report incident', 500, err);
  }
};

module.exports = {
  getIncidentsList,
  reportIncident,
};
