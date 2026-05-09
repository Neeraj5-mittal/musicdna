import Redis from 'ioredis';
import { logger } from '../utils/logger';

let redisClient: Redis | null = null;

export async function connectRedis(): Promise<void> {
  const url = process.env.REDIS_URL || 'redis://localhost:6379';

  redisClient = new Redis(url, {
    maxRetriesPerRequest: 3,
    lazyConnect: true,
    enableAutoPipelining: true,
    reconnectOnError: (err) => {
      logger.warn('Redis reconnect error:', err.message);
      return true;
    },
    retryStrategy: (times) => {
      if (times > 5) {
        logger.error('Redis: Max retries reached');
        return null;
      }
      return Math.min(times * 200, 2000);
    },
  });

  redisClient.on('error', (err) => {
    // Only log error if not already handled
    logger.error('Redis error:', err.message);
  });
  redisClient.on('connect', () => logger.info('Redis: Connected'));
  redisClient.on('reconnecting', () => logger.warn('Redis: Reconnecting...'));

  try {
    await redisClient.connect();
  } catch (err) {
    logger.error('Redis connection failed initially:', err);
    // We don't rethrow here to allow the server to start without Redis
  }
}

export function getRedis(): Redis {
  if (!redisClient) throw new Error('Redis not initialized. Call connectRedis() first.');
  return redisClient;
}

// ─── Cache Helpers ──────────────────────────────────────────────────────────
export const CACHE_TTL = {
  SHORT: 60,          // 1 minute
  MEDIUM: 300,        // 5 minutes
  LONG: 3600,         // 1 hour
  DAY: 86400,         // 24 hours
  WEEK: 604800,       // 7 days
  SPOTIFY_TRACKS: 1800,       // 30 min
  SPOTIFY_ARTISTS: 3600,      // 1 hour
  PERSONALITY: 86400,         // 1 day
  AI_INSIGHTS: 86400 * 3,    // 3 days
  LEADERBOARD: 300,           // 5 minutes
} as const;

export async function cacheGet<T>(key: string): Promise<T | null> {
  try {
    const client = getRedis();
    const data = await client.get(key);
    return data ? (JSON.parse(data) as T) : null;
  } catch {
    return null;
  }
}

export async function cacheSet(key: string, value: unknown, ttl: number): Promise<void> {
  try {
    const client = getRedis();
    await client.setex(key, ttl, JSON.stringify(value));
  } catch (err) {
    logger.warn('Cache set failed:', err);
  }
}

export async function cacheDel(key: string): Promise<void> {
  try {
    const client = getRedis();
    await client.del(key);
  } catch (err) {
    logger.warn('Cache del failed:', err);
  }
}

export async function cacheDelPattern(pattern: string): Promise<void> {
  try {
    const client = getRedis();
    const keys = await client.keys(pattern);
    if (keys.length) await client.del(...keys);
  } catch (err) {
    logger.warn('Cache del pattern failed:', err);
  }
}

export function buildCacheKey(...parts: string[]): string {
  return parts.join(':');
}
