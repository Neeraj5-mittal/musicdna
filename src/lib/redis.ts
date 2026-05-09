// MusicDNA — Redis Client with graceful fallback
import Redis from 'ioredis';

let redis: Redis | null = null;
let connectionFailed = false;

function getRedisClient(): Redis | null {
  if (connectionFailed) return null;
  if (redis) return redis;

  const url = process.env.REDIS_URL;
  if (!url) {
    console.warn('[Redis] REDIS_URL not set — caching disabled, using in-memory fallback');
    connectionFailed = true;
    return null;
  }

  try {
    redis = new Redis(url, {
      maxRetriesPerRequest: 3,
      retryStrategy(times) {
        if (times > 3) {
          connectionFailed = true;
          console.warn('[Redis] Connection failed after 3 retries — falling back to in-memory');
          return null;
        }
        return Math.min(times * 200, 2000);
      },
      lazyConnect: true,
    });

    redis.on('error', (err) => {
      console.error('[Redis] Error:', err.message);
    });

    redis.on('connect', () => {
      console.log('[Redis] Connected successfully');
    });

    return redis;
  } catch {
    connectionFailed = true;
    return null;
  }
}

// In-memory cache fallback
const memoryCache = new Map<string, { value: string; expiresAt: number }>();

export async function cacheGet(key: string): Promise<string | null> {
  const client = getRedisClient();
  if (client) {
    try {
      return await client.get(key);
    } catch {
      // Fall through to memory cache
    }
  }
  const entry = memoryCache.get(key);
  if (entry && entry.expiresAt > Date.now()) return entry.value;
  if (entry) memoryCache.delete(key);
  return null;
}

export async function cacheSet(key: string, value: string, ttlSeconds: number = 3600): Promise<void> {
  const client = getRedisClient();
  if (client) {
    try {
      await client.set(key, value, 'EX', ttlSeconds);
      return;
    } catch {
      // Fall through to memory cache
    }
  }
  memoryCache.set(key, { value, expiresAt: Date.now() + ttlSeconds * 1000 });
}

export async function cacheDel(key: string): Promise<void> {
  const client = getRedisClient();
  if (client) {
    try {
      await client.del(key);
    } catch {
      // ignore
    }
  }
  memoryCache.delete(key);
}

export async function cacheFlushPattern(pattern: string): Promise<void> {
  const client = getRedisClient();
  if (client) {
    try {
      const keys = await client.keys(pattern);
      if (keys.length > 0) await client.del(...keys);
    } catch {
      // ignore
    }
  }
  // Memory cache pattern flush
  for (const key of memoryCache.keys()) {
    if (key.includes(pattern.replace('*', ''))) memoryCache.delete(key);
  }
}

export { redis };
export default getRedisClient;
