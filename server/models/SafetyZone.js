const mongoose = require('mongoose');
const { Schema } = mongoose;

const safetyZoneSchema = new Schema({
  name: { type: String, required: true },
  type: {
    type: String,
    enum: [
      'crime_hotspot',
      'accident_zone',
      'no_lighting',
      'cctv_covered',
      'police_station',
      'safe_zone',
    ],
    required: true,
  },
  severity: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  location: {
    type: { type: String, default: 'Polygon', enum: ['Polygon', 'Point'] },
    coordinates: Schema.Types.Mixed, // Poly coordinates [[[lng, lat]...]] or Point [lng, lat]
  },
  description: { type: String, default: '' },
  dataSource: { type: String, default: 'community' },
  activeFrom: { type: Date, default: Date.now },
  activeTo: { type: Date, default: null }, // null = permanent
  createdAt: { type: Date, default: Date.now },
});

safetyZoneSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('SafetyZone', safetyZoneSchema);
