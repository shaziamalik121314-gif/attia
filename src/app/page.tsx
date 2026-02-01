export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0b0f2a] via-[#140c2f] to-[#1a103d] text-white">

      {/* HERO */}
      <section className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-5xl grid md:grid-cols-2 gap-12 items-center">

          {/* TEXT */}
          <div className="text-center md:text-left">
            <h1 className="text-6xl md:text-7xl font-extrabold mb-6">
              <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                Shazia Malik
              </span>
            </h1>
            <p className="text-2xl font-semibold mb-6">
              <span className="bg-gradient-to-r from-yellow-300 to-pink-400 bg-clip-text text-transparent">
                Creative Frontend Developer
              </span>
            </p>
            <p className="text-gray-300 max-w-xl mb-10 leading-relaxed">
              Blending creativity with technology to build modern, colorful and
              intelligent web experiences.
            </p>
            <div className="flex gap-4">
              <a className="px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 hover:opacity-90 transition">View Work</a>
              <a className="px-8 py-3 rounded-full border border-pink-400/40 hover:bg-pink-400/10 transition">Contact Me</a>
            </div>
          </div>

          {/* ROBOT SHAPE */}
          <div className="flex justify-center">
            <div className="relative w-72 h-72 rounded-[40px] bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-white/20 backdrop-blur">
              <svg viewBox="0 0 200 200" className="absolute inset-6">
                <rect x="40" y="60" width="120" height="100" rx="20" fill="url(#g1)" />
                <circle cx="80" cy="100" r="10" fill="#fff" />
                <circle cx="120" cy="100" r="10" fill="#fff" />
                <rect x="85" y="125" width="30" height="8" rx="4" fill="#fff" />
                <rect x="90" y="35" width="20" height="25" rx="6" fill="url(#g1)" />
                <circle cx="100" cy="30" r="6" fill="#fff" />
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
              </svg>
              <p className="absolute bottom-4 w-full text-center text-sm text-gray-300">AI Inspired Robot</p>
            </div>
          </div>
        </div>
      </section>

      {/* MAGIC HERO CORE */}
      <section className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-6xl grid md:grid-cols-2 gap-16 items-center">

          {/* TEXT */}
          <div className="text-center md:text-left">
            <h1 className="text-6xl md:text-7xl font-extrabold mb-6">
              <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Shazia Malik
              </span>
            </h1>
            <p className="text-2xl font-semibold mb-6">
              <span className="bg-gradient-to-r from-yellow-300 to-pink-400 bg-clip-text text-transparent">
                Futuristic Frontend Developer
              </span>
            </p>
            <p className="text-gray-300 max-w-xl mb-10 leading-relaxed">
              Creating magical, intelligent and visually stunning web experiences
              where design feels alive.
            </p>
            <div className="flex gap-4">
              <a className="px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 hover:opacity-90 transition">Explore Magic</a>
              <a className="px-8 py-3 rounded-full border border-cyan-400/40 hover:bg-cyan-400/10 transition">Contact</a>
            </div>
          </div>

          {/* MAGIC CORE */}
          <div className="relative flex justify-center items-center">
            {/* floating glow rings */}
            <div className="absolute w-80 h-80 rounded-full border border-purple-400/20 animate-pulse" />
            <div className="absolute w-96 h-96 rounded-full border border-cyan-400/10" />

            <div className="relative w-64 h-64 rounded-[32px] bg-gradient-to-br from-purple-500/20 via-pink-500/10 to-cyan-500/20 border border-white/20 backdrop-blur flex items-center justify-center shadow-2xl">

              {/* INNER CORE */}
              <div className="relative w-36 h-36 rounded-full bg-gradient-to-br from-pink-400 via-purple-500 to-cyan-400 flex items-center justify-center shadow-xl">
                <span className="text-3xl font-bold tracking-widest">AI</span>
              </div>

              {/* FLOATING TAGS */}
              <span className="absolute -top-6 px-4 py-1 text-xs rounded-full bg-white/10 border border-white/20 backdrop-blur">Creative</span>
              <span className="absolute -right-8 px-4 py-1 text-xs rounded-full bg-white/10 border border-white/20 backdrop-blur">Modern</span>
              <span className="absolute -bottom-6 px-4 py-1 text-xs rounded-full bg-white/10 border border-white/20 backdrop-blur">Unique</span>
              <span className="absolute -left-8 px-4 py-1 text-xs rounded-full bg-white/10 border border-white/20 backdrop-blur">Elegant</span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">About Me</span>
            </h2>
            <p className="text-gray-300 leading-relaxed">
              I am a passionate frontend developer who loves futuristic designs,
              soft colors and intelligent UI concepts.
            </p>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-pink-500/10 to-purple-500/10 border border-white/10 p-8">
            <p className="italic text-gray-200">“Design meets intelligence.”</p>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="py-24 px-6 bg-black/20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-10 text-center">
            <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Skills</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {["Next.js", "TypeScript", "React", "Tailwind CSS", "JavaScript", "HTML", "CSS", "GitHub"].map(skill => (
              <div key={skill} className="rounded-2xl bg-gradient-to-br from-white/5 to-white/10 border border-white/10 p-6 text-center hover:scale-105 transition">
                <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent font-semibold">
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-10 text-center">
            <span className="bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[1,2,3].map(p => (
              <div key={p} className="rounded-3xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-white/10 p-6 hover:scale-105 transition">
                <div className="h-32 rounded-2xl bg-gradient-to-r from-pink-400/30 to-purple-400/30 mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-pink-300">Portfolio Project</h3>
                <p className="text-sm text-gray-300">AI inspired one-page design.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-24 px-6 bg-black/20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Contact</span>
          </h2>
          <p className="text-gray-300 mb-4">Let’s build something intelligent together</p>
          <p className="text-lg text-pink-300">📧 shaziamalik@email.com</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 text-center text-gray-400 text-sm">
        © 2026 Shazia Malik • Futuristic Portfolio
      </footer>
    </main>
  );
}
