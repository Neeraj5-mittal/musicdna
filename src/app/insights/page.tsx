import Link from 'next/link';

export default function InsightsPage() {
  return (
    <main className="min-h-screen p-6 md:p-12 cinematic-enter">
      <header className="flex justify-between items-center mb-12">
        <Link href="/dashboard" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Back to Dashboard
        </Link>
        <div className="font-outfit font-bold text-xl tracking-tighter">MusicDNA</div>
      </header>

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black font-outfit mb-4 glow-text">Deep Dive Insights</h1>
          <p className="text-xl text-white/60 font-inter">The raw truth about your listening habits, analyzed by AI.</p>
        </div>

        <div className="space-y-8">
          <div className="glass-card p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <h2 className="text-2xl font-bold font-outfit mb-4 flex items-center gap-3">
              <span className="text-purple-400">01</span>
              The Cinematic Summary
            </h2>
            <p className="text-lg md:text-xl text-white/90 font-inter leading-relaxed italic">
              "Your music taste dances between chaos and calm. You're searching for meaning in the melodies, preferring to explore the depths of emotion rather than surface-level pop."
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-card p-8">
              <h2 className="text-2xl font-bold font-outfit mb-4 flex items-center gap-3">
                <span className="text-blue-400">02</span>
                Audio Features
              </h2>
              <div className="space-y-6 mt-8">
                <div>
                  <div className="flex justify-between text-sm mb-2"><span>Valence (Happiness)</span> <span>34%</span></div>
                  <div className="w-full h-1 bg-white/10 rounded-full"><div className="h-full bg-blue-400 rounded-full w-[34%]"></div></div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2"><span>Energy</span> <span>78%</span></div>
                  <div className="w-full h-1 bg-white/10 rounded-full"><div className="h-full bg-orange-400 rounded-full w-[78%]"></div></div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2"><span>Danceability</span> <span>65%</span></div>
                  <div className="w-full h-1 bg-white/10 rounded-full"><div className="h-full bg-pink-400 rounded-full w-[65%]"></div></div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2"><span>Acousticness</span> <span>12%</span></div>
                  <div className="w-full h-1 bg-white/10 rounded-full"><div className="h-full bg-green-400 rounded-full w-[12%]"></div></div>
                </div>
              </div>
            </div>

            <div className="glass-card p-8">
              <h2 className="text-2xl font-bold font-outfit mb-4 flex items-center gap-3">
                <span className="text-pink-400">03</span>
                Mood Spectrum
              </h2>
              <div className="flex flex-col gap-4 mt-8">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-900 to-black border border-indigo-500/50 flex items-center justify-center font-bold">45%</div>
                  <div>
                    <h4 className="font-bold">Melancholic</h4>
                    <p className="text-sm text-white/50">Late night overthinking</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-600 to-black border border-orange-500/50 flex items-center justify-center font-bold">35%</div>
                  <div>
                    <h4 className="font-bold">Aggressive</h4>
                    <p className="text-sm text-white/50">Gym or driving fast</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-600 to-black border border-emerald-500/50 flex items-center justify-center font-bold">20%</div>
                  <div>
                    <h4 className="font-bold">Ethereal</h4>
                    <p className="text-sm text-white/50">Floating through space</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
