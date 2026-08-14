const AppConfig = require('../models/AppConfig');
const redis = require('../config/redis');
const { configs } = require('../scripts/seedAppConfig');

const CACHE_PREFIX = 'config:';
const CACHE_TTL = 3600; // 1 hour

// Default fallback map initialized from seedAppConfig
const defaultConfigMap = {};
configs.forEach((c) => {
  defaultConfigMap[c.key] = c.value;
});

const getConfig = async (key) => {
  // Check Redis / memory cache first
  try {
    const cached = await redis.get(`${CACHE_PREFIX}${key}`);
    if (cached !== null && cached !== undefined) {
      return typeof cached === 'string' ? JSON.parse(cached) : cached;
    }
  } catch (cacheErr) {}

  // Fetch from MongoDB if available
  let configVal = null;
  try {
    if (AppConfig.db && AppConfig.db.readyState === 1) {
      const configDoc = await AppConfig.findOne({ key });
      if (configDoc && configDoc.value !== undefined) {
        configVal = configDoc.value;
      }
    }
  } catch (dbErr) {}

  // Fallback to default in-memory config map
  if (configVal === null || configVal === undefined) {
    configVal = defaultConfigMap[key];
  }

  if (configVal === undefined) {
    throw new Error(`Config key not found: ${key}`);
  }

  // Cache result
  try {
    await redis.set(`${CACHE_PREFIX}${key}`, configVal, CACHE_TTL);
  } catch (err) {}

  return configVal;
};

const getAllConfigs = async () => {
  let dbConfigs = [];
  try {
    if (AppConfig.db && AppConfig.db.readyState === 1) {
      dbConfigs = await AppConfig.find({});
    }
  } catch (err) {}

  if (dbConfigs.length > 0) {
    return dbConfigs.reduce((acc, c) => {
      acc[c.key] = c.value;
      return acc;
    }, {});
  }

  return { ...defaultConfigMap };
};

const updateConfig = async (key, value) => {
  defaultConfigMap[key] = value;

  try {
    if (AppConfig.db && AppConfig.db.readyState === 1) {
      await AppConfig.findOneAndUpdate(
        { key },
        { value, updatedAt: new Date() },
        { upsert: true }
      );
    }
  } catch (err) {}

  // Invalidate cache
  try {
    await redis.del(`${CACHE_PREFIX}${key}`);
  } catch (err) {}

  return getConfig(key);
};

module.exports = { getConfig, getAllConfigs, updateConfig };
