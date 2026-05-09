# MusicDNA 🧬

MusicDNA is a premium, AI-powered Spotify personality analyzer built for virality. Discover your music personality archetype, mood spectrum, and AI-generated insights based on your Spotify listening history.

## 🚀 Tech Stack

### Frontend
- **Next.js 15** (App Router, Server Components)
- **TailwindCSS v4** (Glassmorphism, Animations)
- **TypeScript**
- **Framer Motion & Zustand** (Ready for advanced interactions)

### Backend
- **Node.js & Express**
- **MongoDB Atlas & Mongoose**
- **Redis (Upstash)** for caching API responses
- **Spotify Web API** for data pipeline
- **Google Gemini 1.5 Flash** for AI personality insights
- **JWT** Authentication

### Deployment
- **Docker & Docker Compose**
- **Railway & Render** ready configurations
- **GitHub Actions** CI/CD pipeline

## 📦 Features
- **Spotify OAuth Login:** Secure sessions, persistent refresh tokens.
- **Data Pipeline:** Extracts top artists, tracks, and audio features.
- **Personality Engine:** Generates your music archetype (e.g., Midnight Dreamer, Chaos Romantic).
- **AI Insights:** Uses Gemini to generate your alter ego, neuro-roast, and toxic traits.
- **Shareable Cards:** Ready for Instagram Stories and Twitter/X with a high-end cinematic UI.

## 🛠️ Quick Start (Local Development)

### Prerequisites
- Node.js (v20+)
- Docker & Docker Compose
- Spotify Developer Account (Client ID & Secret)
- Google Gemini API Key

### Setup
1. Copy the environment files:
   ```bash
   cp backend/.env.example backend/.env
   cp .env.example .env
   ```
2. Fill in the required API keys.

### Run with Docker Compose
```bash
docker-compose up --build
```
This will start:
- Frontend (Next.js) on `http://localhost:3000`
- Backend (Express API) on `http://localhost:5000`
- Redis (Cache) on `localhost:6379`

### Run Manually
**Backend:**
```bash
cd backend
npm install
npm run dev
```

**Frontend:**
```bash
npm install
npm run dev
```

## 🎨 UI/UX Enhancements
We have translated the original Google Stitch design into a beautiful, interactive Next.js application featuring:
- Cinematic fade-ins and dynamic glow effects.
- Glassmorphism panels for a premium feel.
- Ambient particle backgrounds.
- Mobile-responsive grids and fluid typography (Inter & Outfit).
