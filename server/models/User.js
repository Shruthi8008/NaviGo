const mongoose = require('mongoose');
const { Schema } = mongoose;

const userSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  profilePic: { type: String, default: '' },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  emergencyContacts: [
    {
      name: { type: String, required: true },
      phone: { type: String, required: true },
      email: { type: String, default: '' },
      relationship: { type: String, default: 'Family' },
    },
  ],
  savedRoutes: [{ type: Schema.Types.ObjectId, ref: 'Route' }],
  tripHistory: [{ type: Schema.Types.ObjectId, ref: 'Route' }],
  fcmToken: { type: String, default: '' },
  isVerified: { type: Boolean, default: false },
  otp: {
    code: String,
    expiresAt: Date,
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('User', userSchema);
