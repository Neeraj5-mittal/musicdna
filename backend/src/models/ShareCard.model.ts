import { Schema, model, Document, Types } from 'mongoose';

export interface IShareCard extends Document {
  userId: Types.ObjectId;
  personalityId: Types.ObjectId;
  cardId: string;
  theme: string;
  imageUrl: string;
  publicUrl: string;
  type: 'story' | 'feed' | 'twitter' | 'discord';
  views: number;
  expiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const ShareCardSchema = new Schema<IShareCard>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    personalityId: { type: Schema.Types.ObjectId, ref: 'PersonalityResult', required: true },
    cardId: { type: String, required: true, unique: true },
    theme: { type: String, default: 'obsidian' },
    imageUrl: { type: String, required: true },
    publicUrl: { type: String, required: true },
    type: { type: String, enum: ['story', 'feed', 'twitter', 'discord'], default: 'story' },
    views: { type: Number, default: 0 },
    expiresAt: { type: Date },
  },
  { timestamps: true, collection: 'share_cards' }
);

export const ShareCard = model<IShareCard>('ShareCard', ShareCardSchema);
