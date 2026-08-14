const { sendSmsNotification } = require('./notificationService');
const SOSAlert = require('../models/SOSAlert');

async function triggerSosBroadcast(io, user, location, address, contacts = []) {
  // 1. Create DB SOS log if connected
  let sosRecord = null;
  try {
    if (SOSAlert.db && SOSAlert.db.readyState === 1) {
      sosRecord = await SOSAlert.create({
        user: user._id || user.id,
        location: {
          type: 'Point',
          coordinates: [location.lng, location.lat],
        },
        address: address || `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}`,
        contactsNotified: contacts.map((c) => ({ name: c.name, phone: c.phone, status: 'sent' })),
        status: 'active',
      });
    }
  } catch (err) {
    console.warn('[SOS Service] DB recording fallback active');
  }

  // 2. Broadcast live location via Socket.IO
  const mapsLink = `https://maps.google.com/?q=${location.lat},${location.lng}`;
  const sosPayload = {
    userId: user._id || user.id,
    userName: user.name || 'SafeRoute User',
    userPhone: user.phone,
    location,
    address,
    mapsLink,
    triggeredAt: new Date().toISOString(),
    status: 'active',
  };

  if (io) {
    // Broadcast to user emergency room and global emergency socket channel
    io.to(`user:${user._id || user.id}`).emit('sos:alert', sosPayload);
    io.emit('sos:broadcast', sosPayload);
  }

  // 3. Send SMS to all emergency contacts
  const smsPromises = contacts.map(async (contact) => {
    const message = `🚨 EMERGENCY ALERT: ${user.name || 'A SafeRoute User'} has triggered an SOS! Live location: ${mapsLink}`;
    return sendSmsNotification(contact.phone, message);
  });

  await Promise.all(smsPromises);

  return {
    sosId: sosRecord ? sosRecord._id : 'sos_' + Date.now(),
    contactsNotifiedCount: contacts.length,
    status: 'active',
  };
}

module.exports = { triggerSosBroadcast };
