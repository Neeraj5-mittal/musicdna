import Link from 'next/link';

const archetypes = [
  { name: "Midnight Dreamer", color: "from-indigo-500 to-purple-600", desc: "Low energy, high emotion. You thrive in the quiet hours." },
  { name: "Chaos Romantic", color: "from-pink-500 to-rose-600", desc: "High energy, erratic genres. You fall in love with a new sound every day." },
  { name: "Sonic Philosopher", color: "from-blue-500 to-cyan-500", desc: "High acousticness, complex structures. You listen to understand." },
  { name: "Indie Wanderer", color: "from-emerald-500 to-teal-600", desc: "High niche score. If it's on the radio, you probably hate it." },
  { name: "Main Character", color: "from-yellow-400 to-orange-500", desc: "High pop, high energy. Your life is a movie and you have the soundtrack." },
  { name: "Digital Rebel", color: "from-red-600 to-black", desc: "High distortion, high chaos. You are the anti-algorithm." }
];

export default function ArchetypesPage() {
  return (
    <main className="min-h-screen p-6 md:p-12 cinematic-enter">
      <header className="flex justify-between items-center mb-12">
        <Link href="/" className="font-outfit font-bold text-xl tracking-tighter">MusicDNA</Link>
      </header>

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black font-outfit mb-4 glow-text">The Archetypes</h1>
          <p className="text-xl text-white/60 font-inter max-w-2xl mx-auto">
            Our AI categorizes listeners into distinct sonic personalities. Which one are you?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {archetypes.map((arch) => (
            <div key={arch.name} className="glass-card p-8 group hover:scale-105 transition-all duration-300 cursor-pointer overflow-hidden relative">
              <div className={`absolute inset-0 bg-gradient-to-br ${arch.color} opacity-20 group-hover:opacity-40 transition-opacity`}></div>
              
              <div className="relative z-10">
                <div className={`w-16 h-16 rounded-full mb-6 bg-gradient-to-br ${arch.color} shadow-lg`}></div>
                <h3 className="text-2xl font-bold font-outfit mb-3">{arch.name}</h3>
                <p className="text-white/70 font-inter">{arch.desc}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
           <Link href="/connect" className="inline-block px-8 py-4 rounded-full bg-white text-black font-bold hover:scale-105 transition-transform">
             Find Out Your Archetype
           </Link>
        </div>
      </div>
    </main>
  );
}
