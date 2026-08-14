const EmergencyContact = require('../models/EmergencyContact');
const { triggerSosBroadcast } = require('../services/sosAlertService');
const { sendSuccess, sendError } = require('../utils/responseHelper');
const { getConfig } = require('../services/configService');

const triggerSOS = async (req, res) => {
  try {
    const { location, address } = req.body;
    const user = req.user || { id: 'usr_anon', name: 'Anonymous Traveler', phone: '' };

    const loc = location || { lat: 0, lng: 0 };
    const addr = address || 'Current Location';

    let contacts = [];
    if (EmergencyContact.db && EmergencyContact.db.readyState === 1 && req.user) {
      contacts = await EmergencyContact.find({ user: req.user.id });
    }

    // Format SMS template from dynamic config
    const template = await getConfig('sos_message_template');
    const locationUrl = `https://maps.google.com/?q=${loc.lat},${loc.lng}`;
    const smsMessage = template
      .replace('{name}', user.name)
      .replace('{locationUrl}', locationUrl);

    const io = req.app.get('io');
    const alertResult = await triggerSosBroadcast(io, user, loc, addr, contacts);

    return sendSuccess(
      res,
      {
        sosAlert: alertResult,
        user,
        location: loc,
        address: addr,
        smsMessage,
        contactsNotified: contacts,
      },
      '🚨 SOS Alert dispatched to emergency contacts & central dispatch!',
      201
    );
  } catch (err) {
    return sendError(res, 'Failed to trigger SOS', 500, err);
  }
};

const getContacts = async (req, res) => {
  try {
    let contacts = [];
    if (EmergencyContact.db && EmergencyContact.db.readyState === 1 && req.user) {
      contacts = await EmergencyContact.find({ user: req.user.id });
    }
    return sendSuccess(res, contacts);
  } catch (err) {
    return sendError(res, 'Failed to fetch contacts', 500, err);
  }
};

const addContact = async (req, res) => {
  try {
    const { name, phone, relationship } = req.body;
    const maxContacts = await getConfig('max_emergency_contacts');

    let currentCount = 0;
    if (EmergencyContact.db && EmergencyContact.db.readyState === 1 && req.user) {
      currentCount = await EmergencyContact.countDocuments({ user: req.user.id });
    }

    if (currentCount >= maxContacts) {
      return sendError(res, `Maximum ${maxContacts} emergency contacts allowed`, 400);
    }

    let newContact = null;
    if (EmergencyContact.db && EmergencyContact.db.readyState === 1 && req.user) {
      newContact = await EmergencyContact.create({
        user: req.user.id,
        name,
        phone,
        relationship: relationship || 'Contact',
      });
    } else {
      newContact = {
        _id: 'ec_' + Date.now(),
        name,
        phone,
        relationship: relationship || 'Contact',
      };
    }

    return sendSuccess(res, newContact, 'Emergency contact added', 201);
  } catch (err) {
    return sendError(res, 'Failed to add contact', 500, err);
  }
};

const removeContact = async (req, res) => {
  try {
    const { id } = req.params;
    if (EmergencyContact.db && EmergencyContact.db.readyState === 1) {
      await EmergencyContact.findByIdAndDelete(id);
    }
    return sendSuccess(res, { id }, 'Contact removed successfully');
  } catch (err) {
    return sendError(res, 'Failed to remove contact', 500, err);
  }
};

module.exports = {
  triggerSOS,
  getContacts,
  addContact,
  removeContact,
};
