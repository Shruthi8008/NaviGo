const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Incident = require('../models/Incident');

const demoIncidents = [
  {
    type: 'harassment',
    severity: 'high',
    address: 'Near Old Airport Junction',
    description: 'Catcalling reported by group near bus shelter at 9:30 PM',
    status: 'verified',
    location: { type: 'Point', coordinates: [77.625, 12.955] },
    occurredAt: new Date(Date.now() - 2 * 24 * 3600 * 1000),
    upvotes: 14,
  },
  {
    type: 'poor_lighting',
    severity: 'medium',
    address: '7th Block Koramangala Park Lane',
    description: 'Dark alley, street lights non-functional',
    status: 'verified',
    location: { type: 'Point', coordinates: [77.615, 12.938] },
    occurredAt: new Date(Date.now() - 3 * 24 * 3600 * 1000),
    upvotes: 9,
  },
  {
    type: 'suspicious_activity',
    severity: 'medium',
    address: 'Indiranagar 100ft Road Alley',
    description: 'Unidentified loitering individuals near parking area',
    status: 'pending',
    location: { type: 'Point', coordinates: [77.638, 12.978] },
    occurredAt: new Date(Date.now() - 1 * 24 * 3600 * 1000),
    upvotes: 5,
  },
];

async function seedIncidents() {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/saferoute';
    await mongoose.connect(mongoURI);
    await Incident.deleteMany({});
    await Incident.insertMany(demoIncidents);
    console.log('[Seed] Incidents seeded successfully!');
  } catch (err) {
    console.error('[Seed Error]', err.message);
  } finally {
    mongoose.connection.close();
  }
}

if (require.main === module) {
  seedIncidents();
}

module.exports = { demoIncidents };
