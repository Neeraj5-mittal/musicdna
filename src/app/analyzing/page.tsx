"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AnalyzingPage() {
  const router = useRouter();
  const [status, setStatus] = useState("Extracting Spotify Data...");

  useEffect(() => {
    // Sequence of fake statuses for cinematic effect while backend processes
    const statuses = [
      "Extracting Spotify Data...",
      "Analyzing Audio Features...",
      "Calculating Chaos Index...",
      "Consulting the AI Oracle...",
      "Generating Your Sonic DNA..."
    ];
    
    let i = 0;
    const interval = setInterval(() => {
      i++;
      if (i < statuses.length) {
        setStatus(statuses[i]);
      }
    }, 1500);

    // Simulate backend fetch and redirect
    const timer = setTimeout(() => {
      router.push('/dashboard');
    }, 8000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [router]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-black relative overflow-hidden cinematic-enter">
      {/* Central animated scanning element */}
      <div className="relative w-64 h-64 flex items-center justify-center mb-12">
        <div className="absolute inset-0 rounded-full border border-white/5 animate-ping" style={{ animationDuration: '3s' }}></div>
        <div className="absolute inset-4 rounded-full border border-white/10 animate-ping delay-75" style={{ animationDuration: '3s' }}></div>
        <div className="absolute inset-8 rounded-full border border-white/20 border-t-[#1db954] animate-spin" style={{ animationDuration: '2s' }}></div>
        <div className="absolute inset-12 rounded-full border border-white/20 border-b-purple-500 animate-spin" style={{ animationDuration: '4s', animationDirection: 'reverse' }}></div>
        
        {/* Core */}
        <div className="w-20 h-20 bg-gradient-to-tr from-[#1db954] to-purple-600 rounded-full shadow-[0_0_50px_rgba(29,185,84,0.5)] animate-pulse"></div>
      </div>

      <h2 className="text-2xl md:text-4xl font-outfit font-bold mb-4 tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50">
        {status}
      </h2>
      <p className="text-white/40 font-inter text-sm tracking-widest uppercase">
        Please don't close this window
      </p>

      {/* Progress Bar */}
      <div className="w-64 h-1 bg-white/10 rounded-full mt-12 overflow-hidden">
        <div className="h-full bg-gradient-to-r from-[#1db954] to-purple-500 w-full origin-left animate-[scaleX_8s_ease-in-out_forwards]"></div>
      </div>
    </main>
  );
}
