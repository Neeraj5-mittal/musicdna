import Link from 'next/link';

export default function RoastPage() {
  return (
    <main className="min-h-screen p-6 md:p-12 flex flex-col items-center justify-center cinematic-enter relative overflow-hidden">
      {/* Intense red/orange background glow for 'roast' theme */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      <header className="absolute top-6 md:top-12 left-6 md:left-12">
        <Link href="/dashboard" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Back
        </Link>
      </header>

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <div className="inline-block px-4 py-1 rounded-full border border-red-500/30 bg-red-500/10 text-red-400 text-sm font-bold uppercase tracking-widest mb-8 animate-pulse">
          AI Neuro-Roast Activated
        </div>
        
        <h1 className="text-4xl md:text-6xl font-black font-outfit mb-12 text-transparent bg-clip-text bg-gradient-to-b from-white to-red-200">
          You listen to music like you're the main character in an indie film that no one asked for.
        </h1>
        
        <div className="glass-card p-8 md:p-10 border-red-500/20 bg-black/40 backdrop-blur-xl">
          <p className="text-lg md:text-xl text-white/80 font-inter leading-relaxed italic mb-8">
            "Your Spotify history is a cry for help disguised as a carefully curated aesthetic. 
            You switch from aggressive trap music to melancholic acoustic covers within the span of 10 minutes, 
            which suggests you either have zero attention span or you're desperately trying to feel something."
          </p>
          
          <div className="pt-8 border-t border-white/10 flex flex-col items-center">
            <p className="text-sm text-white/50 uppercase tracking-widest mb-2">Diagnosed Toxic Trait</p>
            <p className="text-xl font-bold font-outfit text-red-400">
              Skipping a song after 5 seconds because "the vibe shifted".
            </p>
          </div>
        </div>

        <div className="mt-12">
          <button className="px-8 py-4 rounded-full bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold hover:scale-105 transition-transform shadow-[0_0_30px_rgba(239,68,68,0.3)]">
            Share Roast to Story
          </button>
        </div>
      </div>
    </main>
  );
}
