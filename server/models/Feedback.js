const mongoose = require('mongoose');
const { Schema } = mongoose;

const feedbackSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  routeId: { type: String, required: true }, // Route hash or identifier
  startPoint: {
    name: String,
    coordinates: { type: [Number], index: '2dsphere' }, // [lng, lat]
  },
  endPoint: {
    name: String,
    coordinates: { type: [Number], index: '2dsphere' }, // [lng, lat]
  },
  rating: { type: Number, min: 1, max: 5, required: true },
  safetyRating: { type: Number, min: 1, max: 5, default: 4 },
  comment: { type: String, default: '' },
  tags: [
    {
      type: String,
      enum: [
        'well-lit',
        'dark-area',
        'police-nearby',
        'cctv-visible',
        'crowded',
        'isolated',
        'safe-to-travel',
        'avoid-at-night',
        'good-road',
        'accident-prone',
        'harassment-reported',
      ],
    },
  ],
  images: [{ type: String }],
  travelTime: { type: Date, default: Date.now },
  isVerified: { type: Boolean, default: false },
  helpfulVotes: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Feedback', feedbackSchema);
