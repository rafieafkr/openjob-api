import { createClient } from 'redis';

class CacheService {
  constructor() {
    this._client = createClient({
      socket: {
        host: process.env.REDIS_HOST || 'localhost',
      },
    });

    this._client.on('error', (error) => {
      console.error(error);
    });
  }

  async _ensureConnected() {
    if (!this._client.isOpen) {
      await this._client.connect();
    }
  }

  async set(key, value, expirationInSecond = 3600) {
    await this._ensureConnected();
    await this._client.set(key, value, {
      EX: expirationInSecond,
    });
  }

  async get(key) {
    await this._ensureConnected();
    const result = await this._client.get(key);
    if (result === null) {
      throw new Error('Cache tidak ditemukan');
    }
    return result;
  }

  async delete(key) {
    await this._ensureConnected();
    return this._client.del(key);
  }

  async close() {
    if (this._client.isOpen) {
      await this._client.quit();
    }
  }
}

export const cacheService = new CacheService();
