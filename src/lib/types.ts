// MusicDNA — Global TypeScript Types

// ─── Spotify Types ───────────────────────────────────────
export interface SpotifyTokens {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  token_type: string;
  scope: string;
}

export interface SpotifyUser {
  id: string;
  display_name: string;
  email: string;
  images: { url: string; height: number; width: number }[];
  country: string;
  product: string;
  followers: { total: number };
  external_urls: { spotify: string };
  uri: string;
}

export interface SpotifyArtist {
  id: string;
  name: string;
  genres: string[];
  images: { url: string; height: number; width: number }[];
  popularity: number;
  followers: { total: number };
  external_urls: { spotify: string };
}

export interface SpotifyTrack {
  id: string;
  name: string;
  artists: { id: string; name: string }[];
  album: {
    id: string;
    name: string;
    images: { url: string; height: number; width: number }[];
    release_date: string;
  };
  duration_ms: number;
  popularity: number;
  explicit: boolean;
  preview_url: string | null;
  external_urls: { spotify: string };
}

export interface SpotifyAudioFeatures {
  id: string;
  danceability: number;
  energy: number;
  key: number;
  loudness: number;
  mode: number;
  speechiness: number;
  acousticness: number;
  instrumentalness: number;
  liveness: number;
  valence: number;
  tempo: number;
  duration_ms: number;
  time_signature: number;
}

export interface SpotifyRecentlyPlayed {
  track: SpotifyTrack;
  played_at: string;
  context: { type: string; uri: string } | null;
}

// ─── Personality Types ───────────────────────────────────
export type ArchetypeName =
  | 'Midnight Dreamer'
  | 'Chaos Romantic'
  | 'Sonic Philosopher'
  | 'Indie Wanderer'
  | 'Main Character Energy'
  | 'Digital Rebel'
  | 'Emotional Alchemist'
  | 'Cosmic Introvert';

export interface Archetype {
  name: ArchetypeName;
  emoji: string;
  description: string;
  color: string;
  gradient: string;
  traits: string[];
  auraColors: string[];
  tagline: string;
}

export interface MoodProfile {
  valence: number;
  energy: number;
  danceability: number;
  acousticness: number;
  tempo: number;
  instrumentalness: number;
  speechiness: number;
  liveness: number;
}

export interface EmotionalProfile {
  joy: number;
  melancholy: number;
  aggression: number;
  serenity: number;
  nostalgia: number;
  rebellion: number;
  romance: number;
  existential: number;
}

export interface PersonalityScores {
  introExtroScore: number;
  chaosIndex: number;
  focusScore: number;
  nightOwlScore: number;
  popularityBalance: number;
  explicitnessScore: number;
  repetitionScore: number;
  diversityScore: number;
}

export interface GenreDNA {
  genre: string;
  percentage: number;
  color: string;
}

export interface PersonalityData {
  archetype: Archetype;
  moodProfile: MoodProfile;
  emotionalProfile: EmotionalProfile;
  scores: PersonalityScores;
  genreDNA: GenreDNA[];
  auraColors: string[];
  alterEgo: AlterEgo | null;
  aiInsights: AIInsights | null;
}

export interface AlterEgo {
  name: string;
  title: string;
  description: string;
  powers: string[];
  weakness: string;
  theme_song: string;
}

export interface AIInsights {
  personalityDescription: string;
  roast: string;
  shareQuote: string;
  listeningAura: string;
  funFacts: string[];
  musicSoulmate: string;
  guiltyPleasure: string;
}

// ─── Card Types ──────────────────────────────────────────
export type CardType = 'instagram_story' | 'twitter' | 'mobile';

export interface CardConfig {
  type: CardType;
  archetype: ArchetypeName;
  auraColors: string[];
  genreDNA: GenreDNA[];
  stats: Record<string, number>;
  username: string;
  avatarUrl?: string;
  albumCovers: string[];
  alterEgoName?: string;
  shareQuote?: string;
}

export interface ShareLinkData {
  slug: string;
  archetype: ArchetypeName;
  genreDNA: GenreDNA[];
  scores: PersonalityScores;
  auraColors: string[];
  username: string;
  avatarUrl?: string;
  shareQuote?: string;
}

// ─── API Types ───────────────────────────────────────────
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  page: number;
  limit: number;
  total: number;
  hasNext: boolean;
}

// ─── Store Types ─────────────────────────────────────────
export interface UserState {
  user: SpotifyUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface AnalysisState {
  status: 'idle' | 'fetching' | 'analyzing' | 'generating' | 'complete' | 'error';
  progress: number;
  step: string;
  personality: PersonalityData | null;
  error: string | null;
}
