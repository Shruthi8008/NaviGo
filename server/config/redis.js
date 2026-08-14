// Redis Client with in-memory map fallback for zero-dependency execution
class RedisCacheManager {
  constructor() {
    this.memoryStore = new Map();
    this.redisClient = null;
    this.isRedisReady = false;
  }

  async init() {
    try {
      const redis = require('redis');
      this.redisClient = redis.createClient({
        url: process.env.REDIS_URL || 'redis://127.0.0.1:6379',
        socket: { connectTimeout: 1000 },
      });

      this.redisClient.on('error', (err) => {
        if (this.isRedisReady) console.warn('[Redis] Connection error, falling back to memory.');
        this.isRedisReady = false;
      });

      this.redisClient.on('connect', () => {
        this.isRedisReady = true;
        console.log('[Redis] Connected to Redis Cache.');
      });

      try {
        await this.redisClient.connect();
      } catch (connErr) {
        console.log('[Redis] Connection skipped, using built-in memory cache fallback.');
        this.isRedisReady = false;
      }
    } catch (e) {
      console.log('[Redis] Running with built-in memory cache fallback.');
      this.isRedisReady = false;
    }
  }

  async get(key) {
    if (this.isRedisReady && this.redisClient) {
      try {
        const val = await this.redisClient.get(key);
        return val ? JSON.parse(val) : null;
      } catch (err) {
        // fallback
      }
    }
    const item = this.memoryStore.get(key);
    if (!item) return null;
    if (item.expiresAt && item.expiresAt < Date.now()) {
      this.memoryStore.delete(key);
      return null;
    }
    return item.value;
  }

  async set(key, value, ttlSeconds = 600) {
    if (this.isRedisReady && this.redisClient) {
      try {
        await this.redisClient.set(key, JSON.stringify(value), { EX: ttlSeconds });
        return;
      } catch (err) {
        // fallback
      }
    }
    this.memoryStore.set(key, {
      value,
      expiresAt: Date.now() + ttlSeconds * 1000,
    });
  }

  async del(key) {
    if (this.isRedisReady && this.redisClient) {
      try {
        await this.redisClient.del(key);
      } catch (e) {}
    }
    this.memoryStore.delete(key);
  }
}

const cacheManager = new RedisCacheManager();
module.exports = cacheManager;
