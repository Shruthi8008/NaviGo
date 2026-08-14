const mongoose = require('mongoose');
const { Schema } = mongoose;

const emergencyContactSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, default: '' },
  relationship: { type: String, default: 'Contact' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('EmergencyContact', emergencyContactSchema);
