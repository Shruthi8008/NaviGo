const mongoose = require('mongoose');
const { Schema } = mongoose;

const routeSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User' },
  origin: {
    name: String,
    coordinates: [Number], // [lat, lng] or [lng, lat]
  },
  destination: {
    name: String,
    coordinates: [Number],
  },
  polyline: [[Number]], // array of [lat, lng]
  distance: Number, // in km
  duration: Number, // in mins
  safetyScore: Number,
  safetyLabel: String,
  factors: Schema.Types.Mixed,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Route', routeSchema);
