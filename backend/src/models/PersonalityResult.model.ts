import { Schema, model, Document, Types } from 'mongoose';

export interface IPersonalityResult extends Document {
  userId: Types.ObjectId;
  statsId: Types.ObjectId;
  timeRange: string;
  archetype: {
    id: string;
    name: string;
    summary: string;
    color: string;
    description: string;
    quote: string;
  };
  traits: {
    introvertExtrovert: number; // 0-100 (0=introvert, 100=extrovert)
    chaosIndex: number; // 0-100
    focusScore: number; // 0-100
    nightOwlScore: number; // 0-100
    nostalgiaScore: number; // 0-100
    mainstreamNiche: number; // 0-100 (0=mainstream, 100=niche)
  };
  moodProfile: {
    dominantMood: string;
    spectrum: { mood: string; percentage: number }[];
  };
  aiInsights: {
    alterEgo: string;
    roast: string;
    storySummary: string;
    toxicTrait: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const PersonalityResultSchema = new Schema<IPersonalityResult>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    statsId: { type: Schema.Types.ObjectId, ref: 'ListeningStats', required: true },
    timeRange: { type: String, required: true },
    archetype: {
      id: { type: String, required: true },
      name: { type: String, required: true },
      summary: { type: String, required: true },
      color: { type: String, required: true },
      description: { type: String, required: true },
      quote: { type: String, required: true },
    },
    traits: {
      introvertExtrovert: { type: Number, required: true },
      chaosIndex: { type: Number, required: true },
      focusScore: { type: Number, required: true },
      nightOwlScore: { type: Number, required: true },
      nostalgiaScore: { type: Number, required: true },
      mainstreamNiche: { type: Number, required: true },
    },
    moodProfile: {
      dominantMood: { type: String, required: true },
      spectrum: [{
        mood: { type: String, required: true },
        percentage: { type: Number, required: true }
      }],
    },
    aiInsights: {
      alterEgo: { type: String },
      roast: { type: String },
      storySummary: { type: String },
      toxicTrait: { type: String },
    },
  },
  { timestamps: true, collection: 'personality_results' }
);

export const PersonalityResult = model<IPersonalityResult>('PersonalityResult', PersonalityResultSchema);
