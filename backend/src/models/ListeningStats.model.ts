import { Schema, model, Document, Types } from 'mongoose';

export type TimeRange = 'short_term' | 'medium_term' | 'long_term';

export interface ITrackStat {
  spotifyId: string;
  name: string;
  artists: string[];
  albumArt?: string;
  popularity: number;
  audioFeatures?: {
    valence: number;
    energy: number;
    danceability: number;
    acousticness: number;
    tempo: number;
    speechiness: number;
    instrumentalness: number;
    liveness: number;
    loudness: number;
    mode: number;
    key: number;
    timeSignature: number;
  };
}

export interface IArtistStat {
  spotifyId: string;
  name: string;
  genres: string[];
  imageUrl?: string;
  popularity: number;
  followers?: number;
}

export interface IListeningStats extends Document {
  userId: Types.ObjectId;
  timeRange: TimeRange;
  topTracks: ITrackStat[];
  topArtists: IArtistStat[];
  recentTracks: ITrackStat[];
  totalGenres: string[];
  avgAudioFeatures: {
    valence: number;
    energy: number;
    danceability: number;
    acousticness: number;
    tempo: number;
    speechiness: number;
    instrumentalness: number;
    liveness: number;
  };
  explicitnessRatio: number;
  popularityScore: number;
  uniqueArtistCount: number;
  uniqueGenreCount: number;
  fetchedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const TrackStatSchema = new Schema<ITrackStat>({
  spotifyId: String,
  name: String,
  artists: [String],
  albumArt: String,
  popularity: Number,
  audioFeatures: {
    valence: Number,
    energy: Number,
    danceability: Number,
    acousticness: Number,
    tempo: Number,
    speechiness: Number,
    instrumentalness: Number,
    liveness: Number,
    loudness: Number,
    mode: Number,
    key: Number,
    timeSignature: Number,
  },
}, { _id: false });

const ArtistStatSchema = new Schema<IArtistStat>({
  spotifyId: String,
  name: String,
  genres: [String],
  imageUrl: String,
  popularity: Number,
  followers: Number,
}, { _id: false });

const ListeningStatsSchema = new Schema<IListeningStats>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    timeRange: { type: String, enum: ['short_term', 'medium_term', 'long_term'], required: true },
    topTracks: [TrackStatSchema],
    topArtists: [ArtistStatSchema],
    recentTracks: [TrackStatSchema],
    totalGenres: [String],
    avgAudioFeatures: {
      valence: { type: Number, default: 0 },
      energy: { type: Number, default: 0 },
      danceability: { type: Number, default: 0 },
      acousticness: { type: Number, default: 0 },
      tempo: { type: Number, default: 0 },
      speechiness: { type: Number, default: 0 },
      instrumentalness: { type: Number, default: 0 },
      liveness: { type: Number, default: 0 },
    },
    explicitnessRatio: { type: Number, default: 0 },
    popularityScore: { type: Number, default: 0 },
    uniqueArtistCount: { type: Number, default: 0 },
    uniqueGenreCount: { type: Number, default: 0 },
    fetchedAt: { type: Date, default: Date.now },
  },
  { timestamps: true, collection: 'listening_stats' }
);

ListeningStatsSchema.index({ userId: 1, timeRange: 1 }, { unique: true });
ListeningStatsSchema.index({ userId: 1, fetchedAt: -1 });
ListeningStatsSchema.index({ fetchedAt: 1 }, { expireAfterSeconds: 604800 }); // 7-day TTL

export const ListeningStats = model<IListeningStats>('ListeningStats', ListeningStatsSchema);
