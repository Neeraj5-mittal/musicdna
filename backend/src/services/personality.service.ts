import { Types } from 'mongoose';
import { ListeningStats, IListeningStats } from '../models/ListeningStats.model';
import { PersonalityResult } from '../models/PersonalityResult.model';
import { AiInsightsService } from './aiInsights.service';
import { AppError } from '../middleware/errorHandler';

const ARCHETYPES = [
  {
    id: 'midnight_dreamer',
    name: 'Midnight Dreamer',
    summary: 'You thrive in the after-hours, wrapped in slow tempos and melancholic melodies.',
    color: '#a78bfa',
    description: 'Your listening peaks when the world goes quiet. You gravitate toward low energy, acoustic, and highly atmospheric tracks that fuel introspection.',
    quote: '"The night is the only time I can hear myself think."',
    condition: (features: any) => features.energy < 0.4 && features.acousticness > 0.5
  },
  {
    id: 'chaos_romantic',
    name: 'Chaos Romantic',
    summary: 'High energy, high emotion. You live for the dramatic drops and intense lyricism.',
    color: '#ef4444',
    description: 'You swing between intense joy and devastating heartbreak. Your playlist is a rollercoaster of high valence and high energy.',
    quote: '"I need the bass to match my heart rate."',
    condition: (features: any) => features.energy > 0.7 && features.valence > 0.5
  },
  {
    id: 'sonic_philosopher',
    name: 'Sonic Philosopher',
    summary: 'Complex structures and instrumental depth are your playground.',
    color: '#34d399',
    description: 'You appreciate the art behind the sound. High instrumentalness and complex time signatures define your refined taste.',
    quote: '"Words are optional when the melody speaks the truth."',
    condition: (features: any) => features.instrumentalness > 0.3
  },
  {
    id: 'main_character',
    name: 'Main Character Energy',
    summary: 'Upbeat, popular, and totally ready for a montage sequence.',
    color: '#f59e0b',
    description: 'You are the star of your own movie. High popularity and danceability scores mean your life has a carefully curated pop soundtrack.',
    quote: '"Every time I walk outside, the beat drops."',
    condition: (features: any, stats: any) => features.danceability > 0.6 && stats.popularityScore > 70
  },
  {
    id: 'emotional_alchemist',
    name: 'Emotional Alchemist',
    summary: 'Turning sadness into gold with every stream.',
    color: '#3b82f6',
    description: 'Low valence is your comfort zone. You process complex emotions through carefully selected melancholic tracks.',
    quote: '"Sad music makes me feel less alone."',
    condition: (features: any) => features.valence < 0.3
  },
  {
    id: 'digital_rebel',
    name: 'Digital Rebel',
    summary: 'Fast tempos, explicit lyrics, and zero apologies.',
    color: '#ec4899',
    description: 'You like it fast, loud, and unfiltered. High explicitness and high tempo mark your rebellious streak.',
    quote: '"Turn it up until the neighbors complain."',
    condition: (features: any, stats: any) => stats.explicitnessRatio > 0.4 && features.tempo > 120
  },
  {
    id: 'cosmic_introvert',
    name: 'Cosmic Introvert',
    summary: 'Floating in a sea of ambient sounds and chill beats.',
    color: '#8b5cf6',
    description: 'You prefer the quiet comfort of atmospheric, low-tempo soundscapes.',
    quote: '"My headphones are my boundary."',
    condition: (features: any) => features.energy < 0.5 && features.danceability < 0.5
  },
  {
    id: 'indie_wanderer',
    name: 'Indie Wanderer',
    summary: 'Always exploring the fringes of the algorithm.',
    color: '#10b981',
    description: 'Low popularity scores and high genre diversity. You find the hidden gems before they go viral.',
    quote: '"I liked them before they were on TikTok."',
    condition: (features: any, stats: any) => stats.popularityScore < 40 && stats.uniqueGenreCount > 15
  }
];

export class PersonalityService {

  static async generatePersonality(statsId: Types.ObjectId) {
    const stats = await ListeningStats.findById(statsId);
    if (!stats) throw new AppError('Listening stats not found', 404);

    // 1. Calculate Traits (0-100 scales)
    const features = stats.avgAudioFeatures;
    
    // Extrovert = high energy + high danceability + high valence
    const introvertExtrovert = ((features.energy * 0.4) + (features.danceability * 0.4) + (features.valence * 0.2)) * 100;
    
    // Chaos = high tempo variance + high explicitness + high energy
    const chaosIndex = Math.min(100, ((stats.explicitnessRatio * 50) + (features.energy * 50)));
    
    // Focus = high instrumentalness + low speechiness
    const focusScore = Math.min(100, (features.instrumentalness * 70) + ((1 - features.speechiness) * 30));
    
    // Night Owl = high acousticness + low energy + low valence
    const nightOwlScore = Math.min(100, (features.acousticness * 40) + ((1 - features.energy) * 40) + ((1 - features.valence) * 20));

    // Nostalgia = proxy based on low tempo, low danceability
    const nostalgiaScore = Math.min(100, ((1 - features.danceability) * 50) + ((1 - features.energy) * 50));

    // Mainstream vs Niche (0 = mainstream, 100 = niche)
    const mainstreamNiche = 100 - stats.popularityScore;

    // 2. Determine Mood Profile
    const moodSpectrum = [
      { mood: 'Joy', percentage: features.valence * 100 },
      { mood: 'Melancholy', percentage: (1 - features.valence) * 100 },
      { mood: 'Intensity', percentage: features.energy * 100 },
      { mood: 'Calm', percentage: (1 - features.energy) * 100 },
    ].sort((a, b) => b.percentage - a.percentage);

    const dominantMood = moodSpectrum[0].mood;

    // 3. Match Archetype
    let selectedArchetype = ARCHETYPES.find(a => a.condition(features, stats));
    if (!selectedArchetype) {
      // Fallback logic based on highest matching trait
      if (introvertExtrovert > 70) selectedArchetype = ARCHETYPES.find(a => a.id === 'main_character');
      else if (introvertExtrovert < 30) selectedArchetype = ARCHETYPES.find(a => a.id === 'cosmic_introvert');
      else selectedArchetype = ARCHETYPES.find(a => a.id === 'indie_wanderer');
    }

    // 4. Generate AI Insights
    const aiInsights = await AiInsightsService.generateInsights(stats, selectedArchetype!.name);

    // 5. Save to DB
    const personality = await PersonalityResult.findOneAndUpdate(
      { userId: stats.userId, timeRange: stats.timeRange },
      {
        statsId: stats._id,
        archetype: {
          id: selectedArchetype!.id,
          name: selectedArchetype!.name,
          summary: selectedArchetype!.summary,
          color: selectedArchetype!.color,
          description: selectedArchetype!.description,
          quote: selectedArchetype!.quote,
        },
        traits: {
          introvertExtrovert,
          chaosIndex,
          focusScore,
          nightOwlScore,
          nostalgiaScore,
          mainstreamNiche
        },
        moodProfile: {
          dominantMood,
          spectrum: moodSpectrum.slice(0, 3)
        },
        aiInsights
      },
      { new: true, upsert: true }
    );

    return personality;
  }
}
