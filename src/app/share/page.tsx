"use client";

import Link from 'next/link';
import { useState } from 'react';

export default function SharePage() {
  const [copied, setCopied] = useState(false);
  
  const handleCopy = () => {
    navigator.clipboard.writeText("https://musicdna.app/share/user123");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen p-6 md:p-12 flex flex-col items-center justify-center cinematic-enter relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#1db954]/20 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="relative z-10 text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-black font-outfit mb-4 glow-text">Share Your DNA</h1>
        <p className="text-xl text-white/60 font-inter">Show off your music personality or find your sonic soulmate.</p>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row items-center gap-12 w-full max-w-5xl">
        
        {/* Preview Card */}
        <div className="w-full max-w-sm aspect-[9/16] rounded-3xl bg-gradient-to-b from-indigo-900 to-black border border-white/20 shadow-2xl p-6 flex flex-col justify-between transform rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
          <div>
            <div className="flex justify-between items-center mb-8">
              <span className="font-outfit font-bold tracking-tighter">MusicDNA</span>
              <span className="text-xs uppercase tracking-widest text-white/50">v2.0</span>
            </div>
            
            <p className="text-white/60 uppercase tracking-widest text-xs mb-1">Archetype</p>
            <h2 className="text-4xl font-black font-outfit mb-4">Midnight Dreamer</h2>
            
            <div className="space-y-4 mt-8">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                <span className="text-sm text-white/80">90% Night Owl</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                <span className="text-sm text-white/80">65% Chaos Index</span>
              </div>
            </div>
          </div>
          
          <div className="pt-6 border-t border-white/10">
            <p className="text-xs text-white/40 mb-2">Toxic Trait</p>
            <p className="text-sm font-medium italic">"Adding songs to playlists you never listen to."</p>
          </div>
        </div>

        {/* Action Panel */}
        <div className="flex-1 w-full glass-card p-8 text-center md:text-left">
          <h3 className="text-2xl font-bold font-outfit mb-6">Choose Format</h3>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <button className="p-4 rounded-xl border border-[#1db954] bg-[#1db954]/10 text-white font-medium hover:bg-[#1db954]/20 transition-colors">
              Instagram Story
            </button>
            <button className="p-4 rounded-xl border border-white/10 bg-white/5 text-white/70 font-medium hover:bg-white/10 transition-colors">
              Twitter / X
            </button>
            <button className="p-4 rounded-xl border border-white/10 bg-white/5 text-white/70 font-medium hover:bg-white/10 transition-colors">
              Feed Post
            </button>
            <button className="p-4 rounded-xl border border-white/10 bg-white/5 text-white/70 font-medium hover:bg-white/10 transition-colors">
              Download PNG
            </button>
          </div>

          <div className="mb-8">
            <p className="text-sm text-white/60 mb-2">Public Share Link</p>
            <div className="flex items-center gap-2">
              <input 
                type="text" 
                readOnly 
                value="https://musicdna.app/share/user123" 
                className="flex-1 bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-sm text-white/80 outline-none focus:border-white/30"
              />
              <button 
                onClick={handleCopy}
                className="px-6 py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>
          
          <Link href="/dashboard" className="text-sm text-white/40 hover:text-white transition-colors">
            ← Back to Dashboard
          </Link>
        </div>
        
      </div>
    </main>
  );
}
