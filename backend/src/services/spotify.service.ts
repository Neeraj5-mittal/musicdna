import axios, { AxiosInstance } from 'axios';
import { AppError } from '../middleware/errorHandler';
import { SpotifyProfile } from '../models/SpotifyProfile.model';
import { cacheGet, cacheSet, CACHE_TTL } from '../config/redis';
import { Types } from 'mongoose';
import { logger } from '../utils/logger';

export class SpotifyService {
  private static readonly SPOTIFY_API_BASE = 'https://api.spotify.com/v1';
  private static readonly SPOTIFY_ACCOUNTS_BASE = 'https://accounts.spotify.com/api';

  static async getTokensFromCode(code: string): Promise<{ access_token: string; refresh_token: string; expires_in: number; scope: string }> {
    const authOptions = {
      method: 'post',
      url: `${this.SPOTIFY_ACCOUNTS_BASE}/token`,
      headers: {
        'Authorization': 'Basic ' + Buffer.from(process.env.SPOTIFY_CLIENT_ID + ':' + process.env.SPOTIFY_CLIENT_SECRET).toString('base64'),
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      data: new URLSearchParams({
        code: code,
        redirect_uri: process.env.SPOTIFY_REDIRECT_URI as string,
        grant_type: 'authorization_code'
      }).toString()
    };

    try {
      const response = await axios(authOptions);
      return response.data;
    } catch (error: any) {
      logger.error('Spotify token exchange failed:', error.response?.data || error.message);
      throw new AppError('Failed to exchange Spotify authorization code', 400);
    }
  }

  static async refreshAccessToken(userId: Types.ObjectId): Promise<string> {
    const profile = await SpotifyProfile.findOne({ userId }).select('+refreshToken');
    if (!profile) throw new AppError('Spotify profile not found', 404);

    // Check if token is still valid (with 5 min buffer)
    if (profile.tokenExpiresAt.getTime() > Date.now() + 5 * 60 * 1000) {
        return profile.accessToken;
    }

    const authOptions = {
      method: 'post',
      url: `${this.SPOTIFY_ACCOUNTS_BASE}/token`,
      headers: {
        'Authorization': 'Basic ' + Buffer.from(process.env.SPOTIFY_CLIENT_ID + ':' + process.env.SPOTIFY_CLIENT_SECRET).toString('base64'),
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      data: new URLSearchParams({
        grant_type: 'refresh_token',
        refresh_token: profile.refreshToken
      }).toString()
    };

    try {
      const response = await axios(authOptions);
      const { access_token, expires_in, refresh_token } = response.data;

      profile.accessToken = access_token;
      if (refresh_token) profile.refreshToken = refresh_token;
      profile.tokenExpiresAt = new Date(Date.now() + expires_in * 1000);
      await profile.save();

      return access_token;
    } catch (error: any) {
      logger.error('Spotify token refresh failed:', error.response?.data || error.message);
      throw new AppError('Failed to refresh Spotify token. Re-authentication required.', 401);
    }
  }

  private static async getClient(userId: Types.ObjectId): Promise<AxiosInstance> {
    const token = await this.refreshAccessToken(userId);
    return axios.create({
      baseURL: this.SPOTIFY_API_BASE,
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  static async getCurrentUserProfile(token: string) {
    try {
      const response = await axios.get(`${this.SPOTIFY_API_BASE}/me`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return response.data;
    } catch (error: any) {
      logger.error('Failed to get Spotify profile:', error.response?.data || error.message);
      throw new AppError('Failed to get Spotify profile', 400);
    }
  }

  static async getTopItems(userId: Types.ObjectId, type: 'artists' | 'tracks', timeRange: string = 'medium_term', limit: number = 50) {
    const cacheKey = `spotify:${userId}:top_${type}:${timeRange}:${limit}`;
    const cached = await cacheGet(cacheKey);
    if (cached) return cached;

    const client = await this.getClient(userId);
    const response = await client.get(`/me/top/${type}`, { params: { time_range: timeRange, limit } });
    
    await cacheSet(cacheKey, response.data.items, type === 'artists' ? CACHE_TTL.SPOTIFY_ARTISTS : CACHE_TTL.SPOTIFY_TRACKS);
    return response.data.items;
  }

  static async getAudioFeatures(userId: Types.ObjectId, trackIds: string[]) {
    if (!trackIds.length) return [];
    
    const client = await this.getClient(userId);
    
    // Batch request (max 100 per request per Spotify API)
    const batches = [];
    for (let i = 0; i < trackIds.length; i += 100) {
      batches.push(trackIds.slice(i, i + 100).join(','));
    }

    const features = [];
    for (const batch of batches) {
      const response = await client.get('/audio-features', { params: { ids: batch } });
      features.push(...(response.data.audio_features || []));
    }
    
    return features.filter(f => f !== null);
  }
}
