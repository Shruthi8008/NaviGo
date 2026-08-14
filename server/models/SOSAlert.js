const mongoose = require('mongoose');
const { Schema } = mongoose;

const sosAlertSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  triggerTime: { type: Date, default: Date.now },
  location: {
    type: { type: String, default: 'Point' },
    coordinates: { type: [Number], required: true }, // [lng, lat]
  },
  address: { type: String, default: '' },
  contactsNotified: [
    {
      name: String,
      phone: String,
      status: { type: String, default: 'sent' },
    },
  ],
  status: { type: String, enum: ['active', 'resolved'], default: 'active' },
  resolvedAt: { type: Date, default: null },
  createdAt: { type: Date, default: Date.now },
});

sosAlertSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('SOSAlert', sosAlertSchema);
