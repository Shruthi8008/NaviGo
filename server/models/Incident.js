const mongoose = require('mongoose');
const { Schema } = mongoose;

const incidentSchema = new Schema({
  reportedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  type: {
    type: String,
    enum: [
      'harassment',
      'theft',
      'assault',
      'accident',
      'poor_lighting',
      'suspicious_activity',
      'other',
    ],
    required: true,
  },
  location: {
    type: { type: String, default: 'Point' },
    coordinates: { type: [Number], required: true }, // [lng, lat]
  },
  address: { type: String, default: '' },
  description: { type: String, default: '' },
  severity: { type: String, enum: ['low', 'medium', 'high', 'critical'], default: 'medium' },
  status: { type: String, enum: ['pending', 'verified', 'resolved'], default: 'pending' },
  upvotes: { type: Number, default: 0 },
  media: [{ type: String }],
  occurredAt: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now },
});

incidentSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Incident', incidentSchema);
