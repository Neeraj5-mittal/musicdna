"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function LandingPage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden opacity-40 pointer-events-none">
        <motion.div 
          animate={{ 
            y: [0, -20, 0],
            rotate: [12, 15, 12]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] left-[15%] w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] mix-blend-screen"
        />
        <motion.div 
          animate={{ 
            y: [0, 30, 0],
            rotate: [-12, -15, -12]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-emerald/10 rounded-full blur-[120px] mix-blend-screen"
        />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center flex flex-col items-center">
        {/* Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full surface-panel mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-emerald animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.6)]"></span>
          <span className="text-sm font-medium tracking-wider text-foreground uppercase font-mono">MusicDNA Engine Online</span>
        </motion.div>

        {/* Hero Title */}
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl font-black mb-6 tracking-tight"
        >
          <span className="block text-foreground">
            Precision in
          </span>
          <span className="block text-primary glow-text mt-2">
            Darkness.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-2xl mx-auto text-xl md:text-2xl text-outline mb-12 font-light leading-relaxed"
        >
          Developer-grade analysis of your Spotify listening habits. Uncover your archetype, mood spectrum, and acoustic fingerprint.
        </motion.p>

        {/* Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link 
            href="/connect"
            className="group relative inline-flex items-center justify-center px-8 py-4 font-semibold text-background transition-all duration-300 bg-primary hover:bg-primary-container rounded-md overflow-hidden glow-primary"
          >
            <span className="relative flex items-center gap-2">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.84.24 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.72 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
              </svg>
              Initialize Analysis
            </span>
          </Link>
          
          <Link 
            href="/leaderboard"
            className="group inline-flex items-center justify-center px-8 py-4 font-semibold text-foreground transition-all duration-300 surface-card"
          >
            Access Leaderboard
          </Link>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 text-xs text-outline flex items-center justify-center gap-4 font-mono uppercase tracking-widest"
        >
          <span>End-to-End Secure</span>
          <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
          <span>Zero Logging</span>
          <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
          <span>Read-Only Access</span>
        </motion.div>
      </div>
    </main>
  );
}
