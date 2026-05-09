import { Schema, model, Document, Types } from 'mongoose';

export interface IUser extends Document {
  _id: Types.ObjectId;
  spotifyId: string;
  email: string;
  displayName: string;
  avatarUrl?: string;
  country?: string;
  product?: 'free' | 'premium' | 'open';
  followers?: number;
  totalAnalyses: number;
  totalShares: number;
  lastLoginAt: Date;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
  settings: {
    publicProfile: boolean;
    shareOnLeaderboard: boolean;
    emailNotifications: boolean;
  };
}

const UserSchema = new Schema<IUser>(
  {
    spotifyId: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    displayName: { type: String, required: true },
    avatarUrl: { type: String },
    country: { type: String },
    product: { type: String, enum: ['free', 'premium', 'open'] },
    followers: { type: Number, default: 0 },
    totalAnalyses: { type: Number, default: 0 },
    totalShares: { type: Number, default: 0 },
    lastLoginAt: { type: Date, default: Date.now },
    isActive: { type: Boolean, default: true },
    settings: {
      publicProfile: { type: Boolean, default: true },
      shareOnLeaderboard: { type: Boolean, default: true },
      emailNotifications: { type: Boolean, default: false },
    },
  },
  { timestamps: true, collection: 'users' }
);

// Removed redundant index on email as it is handled by unique: true
// UserSchema.index({ email: 1 });
UserSchema.index({ totalAnalyses: -1 });
UserSchema.index({ lastLoginAt: -1 });

export const User = model<IUser>('User', UserSchema);
