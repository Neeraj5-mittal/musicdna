import Link from 'next/link';

const leaderboardData = [
  { rank: 1, name: "Alex K.", archetype: "Chaos Romantic", score: 98 },
  { rank: 2, name: "Sarah M.", archetype: "Midnight Dreamer", score: 95 },
  { rank: 3, name: "David L.", archetype: "Sonic Philosopher", score: 92 },
  { rank: 4, name: "Emma R.", archetype: "Digital Rebel", score: 89 },
  { rank: 5, name: "Chris T.", archetype: "Main Character", score: 85 },
];

export default function LeaderboardPage() {
  return (
    <main className="min-h-screen p-6 md:p-12 cinematic-enter">
      <header className="flex justify-between items-center mb-12">
        <Link href="/" className="font-outfit font-bold text-xl tracking-tighter">MusicDNA</Link>
        <Link href="/connect" className="px-6 py-2 rounded-full bg-[#1db954] text-black font-bold hover:scale-105 transition-transform text-sm">
          Join Leaderboard
        </Link>
      </header>

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black font-outfit mb-4 glow-text">Global Leaderboard</h1>
          <p className="text-xl text-white/60 font-inter">See how your music personality ranks against the world's most chaotic listeners.</p>
        </div>

        <div className="glass-card overflow-hidden">
          <div className="grid grid-cols-12 gap-4 p-6 border-b border-white/10 text-white/50 text-sm uppercase tracking-widest font-medium">
            <div className="col-span-2">Rank</div>
            <div className="col-span-4">Listener</div>
            <div className="col-span-4">Archetype</div>
            <div className="col-span-2 text-right">Chaos Score</div>
          </div>
          
          <div className="divide-y divide-white/5">
            {leaderboardData.map((user) => (
              <div key={user.rank} className="grid grid-cols-12 gap-4 p-6 items-center hover:bg-white/5 transition-colors">
                <div className="col-span-2 font-black text-2xl font-outfit text-white/80">#{user.rank}</div>
                <div className="col-span-4 font-medium flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-500"></div>
                  {user.name}
                </div>
                <div className="col-span-4 text-white/70">
                  <span className="px-3 py-1 rounded-full bg-white/10 text-xs">{user.archetype}</span>
                </div>
                <div className="col-span-2 text-right font-bold text-[#1db954]">{user.score}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
