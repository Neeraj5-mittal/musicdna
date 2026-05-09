import { GoogleGenerativeAI } from '@google/generative-ai';
import { logger } from '../utils/logger';
import { AppError } from '../middleware/errorHandler';

export class AiInsightsService {
  private static genAI = process.env.GEMINI_API_KEY ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY) : null;
  private static model = this.genAI?.getGenerativeModel({ model: 'gemini-1.5-flash' });

  static async generateInsights(stats: any, archetype: string) {
    if (!this.model) {
      logger.warn('AI Provider not configured. Returning fallback insights.');
      return this.getFallbackInsights(archetype);
    }

    // Prepare data summary for AI
    const topArtists = stats.topArtists.slice(0, 5).map((a: any) => a.name).join(', ');
    const topGenres = stats.totalGenres.slice(0, 3).join(', ');
    const features = stats.avgAudioFeatures;
    
    const prompt = `
      You are an edgy, Gen-Z oriented music psychologist analyzing someone's Spotify data.
      Their archetype is: "${archetype}".
      Their top artists: ${topArtists}.
      Their top genres: ${topGenres}.
      Their average audio features (0-1):
      Valence (happiness): ${features.valence?.toFixed(2)}
      Energy: ${features.energy?.toFixed(2)}
      Danceability: ${features.danceability?.toFixed(2)}
      Acousticness: ${features.acousticness?.toFixed(2)}
      
      Generate a JSON response (without markdown formatting, just raw JSON) with exactly these 4 keys:
      {
        "alterEgo": "A 2-3 word phrase describing their music alter ego (e.g. 'Midnight Doomscroller', 'Neon Indie Prince')",
        "roast": "A funny, slightly brutal 1-sentence roast of their music taste based on the data provided.",
        "storySummary": "A cinematic, beautifully written 2-sentence summary of what their listening history says about their emotional state right now.",
        "toxicTrait": "A funny 'toxic trait' based on their listening habits (e.g., 'Listens to sad indie music while doing the dishes to romanticize chores')."
      }
    `;

    try {
      const result = await this.model.generateContent(prompt);
      const text = result.response.text().replace(/```json\n?|\n?```/g, '').trim();
      return JSON.parse(text);
    } catch (error) {
      logger.error('AI Generation Failed:', error);
      return this.getFallbackInsights(archetype);
    }
  }

  private static getFallbackInsights(archetype: string) {
    return {
      alterEgo: "The Mysterious Listener",
      roast: "You listen to music like you're the main character in an indie film that no one asked for.",
      storySummary: "Your music taste dances between chaos and calm. You're searching for meaning in the melodies.",
      toxicTrait: "Skipping a song after 5 seconds because 'the vibe shifted'."
    };
  }
}
