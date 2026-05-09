import { Types } from 'mongoose';
import { SpotifyService } from './spotify.service';
import { ListeningStats, TimeRange } from '../models/ListeningStats.model';
import { User } from '../models/User.model';
import { AppError } from '../middleware/errorHandler';

export class AnalyticsService {
  
  static async generateListeningStats(userId: Types.ObjectId, timeRange: TimeRange = 'medium_term') {
    // 1. Fetch from Spotify
    const [topArtistsRaw, topTracksRaw] = await Promise.all([
      SpotifyService.getTopItems(userId, 'artists', timeRange, 50),
      SpotifyService.getTopItems(userId, 'tracks', timeRange, 50)
    ]);

    if (!topTracksRaw.length && !topArtistsRaw.length) {
      throw new AppError('Not enough Spotify data to analyze', 400);
    }

    // 2. Fetch Audio Features for Top Tracks
    const trackIds = topTracksRaw.map((t: any) => t.id);
    const audioFeaturesRaw = await SpotifyService.getAudioFeatures(userId, trackIds);
    const audioFeaturesMap = new Map(audioFeaturesRaw.map((f: any) => [f.id, f]));

    // 3. Process Data
    const topTracks = topTracksRaw.map((track: any) => {
      const features = audioFeaturesMap.get(track.id);
      return {
        spotifyId: track.id,
        name: track.name,
        artists: track.artists.map((a: any) => a.name),
        albumArt: track.album?.images?.[0]?.url,
        popularity: track.popularity,
        audioFeatures: features ? {
          valence: features.valence,
          energy: features.energy,
          danceability: features.danceability,
          acousticness: features.acousticness,
          tempo: features.tempo,
          speechiness: features.speechiness,
          instrumentalness: features.instrumentalness,
          liveness: features.liveness,
          loudness: features.loudness,
          mode: features.mode,
          key: features.key,
          timeSignature: features.time_signature,
        } : undefined
      };
    });

    const topArtists = topArtistsRaw.map((artist: any) => ({
      spotifyId: artist.id,
      name: artist.name,
      genres: artist.genres,
      imageUrl: artist.images?.[0]?.url,
      popularity: artist.popularity,
      followers: artist.followers?.total
    }));

    // 4. Aggregate Global Stats
    const totalGenres = Array.from(new Set(topArtistsRaw.flatMap((a: any) => a.genres)));
    
    // Calculate Averages
    const featureKeys = ['valence', 'energy', 'danceability', 'acousticness', 'tempo', 'speechiness', 'instrumentalness', 'liveness'] as const;
    const avgAudioFeatures: Record<string, number> = {};
    
    for (const key of featureKeys) {
        const validTracks = topTracks.filter((t: any) => t.audioFeatures && t.audioFeatures[key] !== undefined);
        const sum = validTracks.reduce((acc: number, t: any) => acc + t.audioFeatures![key], 0);
        avgAudioFeatures[key] = validTracks.length ? sum / validTracks.length : 0;
    }

    const explicitCount = topTracksRaw.filter((t: any) => t.explicit).length;
    const explicitnessRatio = topTracksRaw.length ? explicitCount / topTracksRaw.length : 0;

    const popularitySum = topArtistsRaw.reduce((sum: number, a: any) => sum + a.popularity, 0);
    const popularityScore = topArtistsRaw.length ? popularitySum / topArtistsRaw.length : 0;

    // 5. Save or Update to Database
    const statsData = {
      userId,
      timeRange,
      topTracks,
      topArtists,
      recentTracks: [], // Can be fetched if needed
      totalGenres,
      avgAudioFeatures,
      explicitnessRatio,
      popularityScore,
      uniqueArtistCount: topArtists.length,
      uniqueGenreCount: totalGenres.length,
      fetchedAt: new Date()
    };

    const stats = await ListeningStats.findOneAndUpdate(
      { userId, timeRange },
      { $set: statsData },
      { new: true, upsert: true }
    );

    await User.findByIdAndUpdate(userId, { $inc: { totalAnalyses: 1 } });

    return stats;
  }

  static async getLatestStats(userId: Types.ObjectId, timeRange: TimeRange = 'medium_term') {
    let stats = await ListeningStats.findOne({ userId, timeRange }).sort({ fetchedAt: -1 });
    
    // If stats are older than 1 day or don't exist, generate new ones
    if (!stats || (Date.now() - stats.fetchedAt.getTime() > 24 * 60 * 60 * 1000)) {
        stats = await this.generateListeningStats(userId, timeRange);
    }
    
    return stats;
  }
}
