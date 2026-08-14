const mongoose = require('mongoose');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');
dotenv.config();

const SafetyZone = require('../models/SafetyZone');
const Incident = require('../models/Incident');
const { demoSafetyZones } = require('./seedSafetyZones');
const { demoIncidents } = require('./seedIncidents');

async function seedAll() {
  const atlasURI = process.env.MONGO_URI;
  const localURI = 'mongodb://127.0.0.1:27017/saferoute';

  let connected = false;

  // 1. Try connecting to MongoDB Atlas (short 4s timeout)
  if (atlasURI) {
    try {
      console.log('[Seed] Attempting MongoDB Atlas connection...');
      await mongoose.connect(atlasURI, { serverSelectionTimeoutMS: 4000 });
      console.log('✅ Connected to MongoDB Atlas cluster!');
      connected = true;
    } catch (err) {
      console.warn('⚠️ Atlas Connection Timeout/Paused:', err.message);
    }
  }

  // 2. Try connecting to local MongoDB if Atlas unavailable
  if (!connected) {
    try {
      console.log('[Seed] Trying local MongoDB (mongodb://127.0.0.1:27017/saferoute)...');
      await mongoose.connect(localURI, { serverSelectionTimeoutMS: 2000 });
      console.log('✅ Connected to local MongoDB!');
      connected = true;
    } catch (err) {
      console.warn('⚠️ Local MongoDB not running:', err.message);
    }
  }

  // 3. Database seeding execution
  if (connected) {
    try {
      await SafetyZone.deleteMany({});
      await SafetyZone.insertMany(demoSafetyZones);

      await Incident.deleteMany({});
      await Incident.insertMany(demoIncidents);

      console.log('🎉 SafeRoute Database Seed Complete (MongoDB)!');
    } catch (err) {
      console.error('❌ Data insert error:', err.message);
    } finally {
      mongoose.connection.close();
    }
  } else {
    // 4. Save local JSON cache fallback so application routes and safety zones work 100% offline
    try {
      const mockDir = path.join(__dirname, '../data');
      if (!fs.existsSync(mockDir)) fs.mkdirSync(mockDir, { recursive: true });

      fs.writeFileSync(path.join(mockDir, 'safetyZones.json'), JSON.stringify(demoSafetyZones, null, 2));
      fs.writeFileSync(path.join(mockDir, 'incidents.json'), JSON.stringify(demoIncidents, null, 2));

      console.log('🎉 SafeRoute Database Seed Complete (Local Cache Mode)!');
      console.log('ℹ️ Seeded 6 Safety Zones & 4 Emergency Incidents into server/data/');
    } catch (fsErr) {
      console.error('❌ Local seed error:', fsErr.message);
    }
  }
}

seedAll();
