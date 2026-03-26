/**
 * KV Cache service - read-through caching layer for artist data
 *
 * Cache keys:
 *   artists:list          - All artists listing
 *   artist:{id}           - Single artist details
 *   artist:{id}:albums    - Albums for an artist
 *   album:{id}:songs      - Songs for an album
 *
 * TTL: 1 hour (3600 seconds)
 */

const CACHE_TTL = 3600; // 1 hour in seconds

export class CacheService {
  constructor(private kv: KVNamespace) {}

  async get<T>(key: string): Promise<T | null> {
    try {
      const cached = await this.kv.get(key, "json");
      return cached as T | null;
    } catch {
      return null;
    }
  }

  async set(key: string, data: unknown): Promise<void> {
    try {
      await this.kv.put(key, JSON.stringify(data), {
        expirationTtl: CACHE_TTL,
      });
    } catch (e) {
      // KV write failures should not break the app
      console.error(`Cache write failed for key ${key}:`, e);
    }
  }

  async invalidate(key: string): Promise<void> {
    try {
      await this.kv.delete(key);
    } catch {
      // Ignore delete failures
    }
  }

  async invalidatePattern(prefix: string): Promise<void> {
    try {
      const keys = await this.kv.list({ prefix });
      await Promise.all(keys.keys.map((k) => this.kv.delete(k.name)));
    } catch {
      // Ignore failures
    }
  }
}
