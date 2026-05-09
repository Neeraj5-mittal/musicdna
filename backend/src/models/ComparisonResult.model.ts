import { Schema, model, Document, Types } from 'mongoose';

export interface IComparisonResult extends Document {
  initiatorId: Types.ObjectId;
  targetId: Types.ObjectId;
  matchScore: number; // 0-100
  compatibilityAura: string;
  sharedArtists: string[];
  sharedGenres: string[];
  aiAnalysis: string;
  createdAt: Date;
}

const ComparisonResultSchema = new Schema<IComparisonResult>(
  {
    initiatorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    targetId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    matchScore: { type: Number, required: true },
    compatibilityAura: { type: String, required: true },
    sharedArtists: [{ type: String }],
    sharedGenres: [{ type: String }],
    aiAnalysis: { type: String },
  },
  { timestamps: { updatedAt: false }, collection: 'comparison_results' }
);

ComparisonResultSchema.index({ initiatorId: 1, targetId: 1 }, { unique: true });

export const ComparisonResult = model<IComparisonResult>('ComparisonResult', ComparisonResultSchema);
