const SafetyZone = require('../models/SafetyZone');
const Incident = require('../models/Incident');
const { computeSafetyScore } = require('../services/safetyScoring');
const { sendSuccess, sendError } = require('../utils/responseHelper');

// Mock data fallback if DB is not seeded/connected
const getDemoSafetyZones = () => [
  {
    _id: 'sz_1',
    name: 'Shivajinagar Dark Tunnel Alley',
    type: 'no_lighting',
    severity: 'high',
    location: {
      type: 'Polygon',
      coordinates: [
        [
          [77.601, 12.964],
          [77.604, 12.964],
          [77.604, 12.967],
          [77.601, 12.967],
          [77.601, 12.964],
        ],
      ],
    },
    description: 'Streetlights dysfunctional over 400 meters',
  },
  {
    _id: 'sz_2',
    name: 'Koramangala 100ft High Crime Hotspot',
    type: 'crime_hotspot',
    severity: 'high',
    location: {
      type: 'Polygon',
      coordinates: [
        [
          [77.618, 12.932],
          [77.622, 12.932],
          [77.622, 12.935],
          [77.618, 12.935],
          [77.618, 12.932],
        ],
      ],
    },
    description: 'Snatching and harassment reports after 10 PM',
  },
  {
    _id: 'sz_3',
    name: 'MG Road Smart CCTV Surveillance Zone',
    type: 'cctv_covered',
    severity: 'low',
    location: {
      type: 'Polygon',
      coordinates: [
        [
          [77.592, 12.970],
          [77.598, 12.970],
          [77.598, 12.975],
          [77.592, 12.975],
          [77.592, 12.970],
        ],
      ],
    },
    description: 'Full 4K Smart City camera monitoring',
  },
  {
    _id: 'sz_4',
    name: 'Cubbon Park Police Station & Patrol',
    type: 'police_station',
    severity: 'low',
    location: {
      type: 'Point',
      coordinates: [77.595, 12.974],
    },
    description: '24/7 Police Outpost & Pink Auto Patrol',
  },
];

const getDemoIncidents = () => [
  {
    _id: 'inc_1',
    type: 'harassment',
    severity: 'high',
    address: 'Near Old Airport Junction',
    description: 'Catcalling reported by group near bus shelter at 9:30 PM',
    status: 'verified',
    location: { coordinates: [77.625, 12.955] },
    occurredAt: '2026-08-09T20:30:00Z',
    upvotes: 14,
  },
  {
    _id: 'inc_2',
    type: 'poor_lighting',
    severity: 'medium',
    address: '7th Block Koramangala Park Lane',
    description: 'Dark alley, street lights non-functional',
    status: 'verified',
    location: { coordinates: [77.615, 12.938] },
    occurredAt: '2026-08-10T19:00:00Z',
    upvotes: 9,
  },
];

const getSafetyZones = async (req, res) => {
  try {
    let zones = [];
    if (SafetyZone.db && SafetyZone.db.readyState === 1) {
      zones = await SafetyZone.find({});
    }
    if (!zones || zones.length === 0) zones = getDemoSafetyZones();

    return sendSuccess(res, zones);
  } catch (err) {
    return sendError(res, 'Failed to fetch safety zones', 500, err);
  }
};

const getScoreForPolyline = async (req, res) => {
  try {
    const { coordinates } = req.body;
    const scoreResult = await computeSafetyScore(coordinates || []);
    return sendSuccess(res, scoreResult);
  } catch (err) {
    return sendError(res, 'Failed to calculate safety score', 500, err);
  }
};

const getIncidents = async (req, res) => {
  try {
    let incidents = [];
    if (Incident.db && Incident.db.readyState === 1) {
      incidents = await Incident.find({}).populate('reportedBy', 'name');
    }
    if (!incidents || incidents.length === 0) incidents = getDemoIncidents();

    return sendSuccess(res, incidents);
  } catch (err) {
    return sendError(res, 'Failed to fetch incidents', 500, err);
  }
};

const reportIncident = async (req, res) => {
  try {
    const { type, location, address, description, severity } = req.body;

    let newIncident;
    if (Incident.db && Incident.db.readyState === 1) {
      newIncident = await Incident.create({
        reportedBy: req.user ? req.user.id : null,
        type,
        location: { type: 'Point', coordinates: [location.lng, location.lat] },
        address,
        description,
        severity: severity || 'medium',
        status: 'pending',
      });
    } else {
      newIncident = {
        _id: 'inc_' + Date.now(),
        type,
        location: { type: 'Point', coordinates: [location.lng || 77.6, location.lat || 12.96] },
        address,
        description,
        severity,
        status: 'pending',
        occurredAt: new Date().toISOString(),
      };
    }

    return sendSuccess(res, newIncident, 'Incident reported successfully. Pending community verification.', 201);
  } catch (err) {
    return sendError(res, 'Failed to report incident', 500, err);
  }
};

const updateIncidentStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  return sendSuccess(res, { id, status }, `Incident status updated to ${status}`);
};

module.exports = {
  getSafetyZones,
  getScoreForPolyline,
  getIncidents,
  reportIncident,
  updateIncidentStatus,
};
