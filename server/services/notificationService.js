async function sendPushNotification(fcmToken, title, body, data = {}) {
  console.log(`[Notification Service] Sending Push to ${fcmToken}: "${title}" - ${body}`);
  return { success: true, messageId: 'msg_' + Date.now() };
}

async function sendSmsNotification(phone, message) {
  console.log(`[SMS Service / Twilio] SMS sent to ${phone}: "${message}"`);
  return { success: true, sid: 'SM' + Date.now() };
}

module.exports = { sendPushNotification, sendSmsNotification };
