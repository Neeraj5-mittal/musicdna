import { Schema, model, Document, Types } from 'mongoose';

export interface ISpotifyProfile extends Document {
  userId: Types.ObjectId;
  spotifyId: string;
  accessToken: string;
  refreshToken: string;
  tokenExpiresAt: Date;
  scope: string;
  lastSyncedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const SpotifyProfileSchema = new Schema<ISpotifyProfile>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    spotifyId: { type: String, required: true, index: true },
    accessToken: { type: String, required: true, select: false },
    refreshToken: { type: String, required: true, select: false },
    tokenExpiresAt: { type: Date, required: true },
    scope: { type: String, required: true },
    lastSyncedAt: { type: Date },
  },
  { timestamps: true, collection: 'spotify_profiles' }
);

// Removed redundant index on userId as it is handled by unique: true
// SpotifyProfileSchema.index({ userId: 1 });
SpotifyProfileSchema.index({ tokenExpiresAt: 1 });

export const SpotifyProfile = model<ISpotifyProfile>('SpotifyProfile', SpotifyProfileSchema);
