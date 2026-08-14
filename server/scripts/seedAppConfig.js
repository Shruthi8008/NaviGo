const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const AppConfig = require('../models/AppConfig');

const configs = [
  {
    key: 'safety_weights',
    value: {
      lighting: 0.20,
      cctv: 0.20,
      police: 0.15,
      crime: 0.20,
      accident: 0.10,
      traffic: 0.05,
      community: 0.10,
    },
    description: 'Weights for safety scoring factors',
  },
  {
    key: 'safety_labels',
    value: {
      safe_threshold: 75,
      moderate_threshold: 50,
      safe_label: 'Safe',
      moderate_label: 'Moderate',
      risky_label: 'Risky',
    },
    description: 'Thresholds and labels for safety scores',
  },
  {
    key: 'safety_zone_penalties',
    value: {
      crime_hotspot_high: -25,
      crime_hotspot_low: -15,
      accident_zone_high: -20,
      accident_zone_low: -10,
      no_lighting: -10,
      cctv_covered: 10,
      police_station: 10,
      safe_zone: 15,
    },
    description: 'Score changes per safety zone type',
  },
  {
    key: 'incident_types',
    value: [
      'harassment',
      'theft',
      'assault',
      'accident',
      'poor_lighting',
      'suspicious_activity',
      'other',
    ],
    description: 'Valid incident types for reporting',
  },
  {
    key: 'incident_severities',
    value: ['low', 'medium', 'high', 'critical'],
    description: 'Valid severity levels',
  },
  {
    key: 'feedback_tags',
    value: [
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
    description: 'Tags users can apply to route feedback',
  },
  {
    key: 'route_score_fallback_range',
    value: {
      shortest_min: 40,
      shortest_max: 60,
      safest_min: 76,
      safest_max: 95,
    },
    description: 'Score ranges when only 1 OSRM route is returned',
  },
  {
    key: 'map_defaults',
    value: {
      lat: 20.5937,
      lng: 78.9629,
      zoom: 5,
    },
    description: 'Default map center coordinates',
  },
  {
    key: 'sos_message_template',
    value: 'ALERT: {name} has triggered an SOS on SafeRoute. Live location: {locationUrl}',
    description: 'SMS template for SOS alerts',
  },
  {
    key: 'max_feedback_images',
    value: 3,
    description: 'Maximum images per feedback submission',
  },
  {
    key: 'max_emergency_contacts',
    value: 5,
    description: 'Maximum emergency contacts per user',
  },
  {
    key: 'pagination',
    value: {
      feedback_limit: 10,
      incidents_limit: 20,
      history_limit: 15,
    },
    description: 'Pagination limits for list endpoints',
  },
  {
    key: 'supported_travel_modes',
    value: ['driving', 'walking', 'cycling'],
    description: 'Travel modes supported by OSRM',
  },
  {
    key: 'user_roles',
    value: ['user', 'admin'],
    description: 'Valid user roles in the system',
  },
];

async function seedAppConfig() {
  const atlasURI = process.env.MONGO_URI;
  const localURI = 'mongodb://127.0.0.1:27017/saferoute';
  let connected = false;

  if (atlasURI) {
    try {
      await mongoose.connect(atlasURI, { serverSelectionTimeoutMS: 4000 });
      console.log('[SeedAppConfig] Connected to Atlas MongoDB');
      connected = true;
    } catch (err) {
      console.warn('[SeedAppConfig] Atlas connection skipped/failed:', err.message);
    }
  }

  if (!connected) {
    try {
      await mongoose.connect(localURI, { serverSelectionTimeoutMS: 2000 });
      console.log('[SeedAppConfig] Connected to local MongoDB');
      connected = true;
    } catch (err) {
      console.warn('[SeedAppConfig] Local MongoDB skipped:', err.message);
    }
  }

  if (connected) {
    try {
      for (const item of configs) {
        await AppConfig.findOneAndUpdate(
          { key: item.key },
          { value: item.value, description: item.description, updatedAt: new Date() },
          { upsert: true, new: true }
        );
      }
      console.log('🎉 SafeRoute AppConfig Seeding Complete!');
    } catch (err) {
      console.error('❌ AppConfig seeding error:', err.message);
    } finally {
      mongoose.connection.close();
    }
  } else {
    // Fallback: save to local JSON file for offline runtime fallback
    const fs = require('fs');
    const path = require('path');
    const dataDir = path.join(__dirname, '../data');
    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
    
    const configMap = {};
    configs.forEach(c => configMap[c.key] = c.value);
    fs.writeFileSync(path.join(dataDir, 'appConfigs.json'), JSON.stringify(configMap, null, 2));
    console.log('🎉 SafeRoute AppConfig Seeding Complete (Local JSON Fallback Cache)!');
  }
}

module.exports = { seedAppConfig, configs };

if (require.main === module) {
  seedAppConfig();
}
