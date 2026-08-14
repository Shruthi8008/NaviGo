const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const SafetyZone = require('../models/SafetyZone');

const demoSafetyZones = [
  {
    name: 'Shivajinagar Dark Tunnel Stretch',
    type: 'no_lighting',
    severity: 'high',
    location: {
      type: 'Polygon',
      coordinates: [
        [
          [77.601, 12.964],
          [77.605, 12.964],
          [77.605, 12.968],
          [77.601, 12.968],
          [77.601, 12.964],
        ],
      ],
    },
    description: 'Streetlights out over 500m area',
    dataSource: 'community',
  },
  {
    name: 'Koramangala 100ft Night Hotspot',
    type: 'crime_hotspot',
    severity: 'high',
    location: {
      type: 'Polygon',
      coordinates: [
        [
          [77.618, 12.932],
          [77.623, 12.932],
          [77.623, 12.936],
          [77.618, 12.936],
          [77.618, 12.932],
        ],
      ],
    },
    description: 'Multiple phone snatching and harassment reports',
    dataSource: 'police_api',
  },
  {
    name: 'MG Road Smart CCTV Surveillance Belt',
    type: 'cctv_covered',
    severity: 'low',
    location: {
      type: 'Polygon',
      coordinates: [
        [
          [77.592, 12.97],
          [77.599, 12.97],
          [77.599, 12.976],
          [77.592, 12.976],
          [77.592, 12.97],
        ],
      ],
    },
    description: 'High-definition 24/7 CCTV surveillance',
    dataSource: 'admin',
  },
  {
    name: 'Cubbon Park Police Outpost',
    type: 'police_station',
    severity: 'low',
    location: {
      type: 'Point',
      coordinates: [77.595, 12.974],
    },
    description: '24/7 Women Police Assistance Desk',
    dataSource: 'police_api',
  },
  {
    name: 'Forum Mall Safe Haven Area',
    type: 'safe_zone',
    severity: 'low',
    location: {
      type: 'Polygon',
      coordinates: [
        [
          [77.611, 12.934],
          [77.615, 12.934],
          [77.615, 12.938],
          [77.611, 12.938],
          [77.611, 12.934],
        ],
      ],
    },
    description: 'Crowded, 24/7 security guards and well-lit',
    dataSource: 'community',
  },
];

async function seedZones() {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/saferoute';
    await mongoose.connect(mongoURI);
    await SafetyZone.deleteMany({});
    await SafetyZone.insertMany(demoSafetyZones);
    console.log('[Seed] Safety zones seeded successfully!');
  } catch (err) {
    console.error('[Seed Error]', err.message);
  } finally {
    mongoose.connection.close();
  }
}

if (require.main === module) {
  seedZones();
}

module.exports = { demoSafetyZones };
