"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';

// Mock data to demonstrate the UI until backend is connected via Zustand
const mockPersonality = {
  archetype: {
    name: "Midnight Dreamer",
    color: "from-indigo-500 to-purple-600",
    quote: "You find clarity when the world goes quiet.",
  },
  aiInsights: {
    alterEgo: "Neon Somnambulist",
    toxicTrait: "Adding songs to playlists you never listen to because 'the vibe was right'.",
  },
  traits: {
    introvertExtrovert: 30,
    chaosIndex: 65,
    nightOwlScore: 90,
  }
};

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="min-h-screen p-6 md:p-12 cinematic-enter">
      {/* Header */}
      <header className="flex justify-between items-center mb-12">
        <div className="font-outfit font-bold text-xl tracking-tighter">MusicDNA</div>
        <div className="flex gap-4">
          <Link href="/share" className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors font-medium text-sm">
            Share
          </Link>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#1db954] to-black border border-white/20"></div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        
        {/* Main Archetype Card */}
        <div className={`col-span-1 lg:col-span-2 glass-card p-8 relative overflow-hidden bg-gradient-to-br ${mockPersonality.archetype.color} mix-blend-screen`}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="relative z-10 h-full flex flex-col justify-between min-h-[400px]">
            <div>
              <p className="text-white/60 font-medium uppercase tracking-widest text-sm mb-2">Your Archetype</p>
              <h1 className="text-5xl md:text-7xl font-black font-outfit mb-6 tracking-tighter glow-text">
                {mockPersonality.archetype.name}
              </h1>
              <p className="text-xl md:text-2xl text-white/90 max-w-lg font-inter font-light italic">
                "{mockPersonality.archetype.quote}"
              </p>
            </div>
            
            <div className="mt-12 flex flex-wrap gap-4">
              <Link href="/insights" className="px-6 py-3 rounded-full bg-white text-black font-bold hover:scale-105 transition-transform">
                Deep Dive Insights
              </Link>
              <Link href="/roast" className="px-6 py-3 rounded-full glass-panel hover:bg-white/10 transition-colors">
                Neuro-Roast
              </Link>
            </div>
          </div>
        </div>

        {/* AI Insights Card */}
        <div className="glass-card p-8 flex flex-col justify-between">
          <div>
            <p className="text-white/60 font-medium uppercase tracking-widest text-sm mb-6">AI Analysis</p>
            
            <div className="mb-8">
              <p className="text-sm text-white/50 mb-1">Alter Ego</p>
              <p className="text-2xl font-bold font-outfit text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
                {mockPersonality.aiInsights.alterEgo}
              </p>
            </div>

            <div>
              <p className="text-sm text-white/50 mb-1">Toxic Trait</p>
              <p className="text-lg font-inter text-white/90">
                {mockPersonality.aiInsights.toxicTrait}
              </p>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-white/10">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm">Chaos Index</span>
              <span className="text-sm font-bold">{mockPersonality.traits.chaosIndex}%</span>
            </div>
            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-yellow-400 to-red-500 rounded-full" style={{ width: `${mockPersonality.traits.chaosIndex}%` }}></div>
            </div>
          </div>
        </div>

        {/* Top Tracks / Genres Grid */}
        <div className="col-span-1 lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
           <div className="glass-card p-8">
              <h3 className="text-xl font-bold font-outfit mb-6">Sonic Spectrum</h3>
              <div className="space-y-4">
                {[
                  { label: "Night Owl", value: mockPersonality.traits.nightOwlScore, color: "bg-blue-500" },
                  { label: "Introvert", value: mockPersonality.traits.introvertExtrovert, color: "bg-purple-500" }
                ].map(stat => (
                   <div key={stat.label}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-white/70">{stat.label}</span>
                      <span className="text-sm font-bold">{stat.value}%</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className={`h-full ${stat.color} rounded-full`} style={{ width: `${stat.value}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
           </div>
           
           <div className="glass-card p-8 flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#1db954]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="text-center relative z-10">
                <h3 className="text-2xl font-bold font-outfit mb-2">Compare with Friends</h3>
                <p className="text-white/60 mb-6 text-sm">Find your music soulmate or nemesis.</p>
                <Link href="/share" className="px-6 py-3 rounded-full bg-white text-black font-bold hover:scale-105 transition-transform inline-block">
                  Generate Share Link
                </Link>
              </div>
           </div>
        </div>

      </div>
    </main>
  );
}
