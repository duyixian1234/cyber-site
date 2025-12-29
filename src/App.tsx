import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";

function App() {
  return (
    <div className="min-h-screen bg-cyber-black text-white selection:bg-cyber-neon-blue selection:text-cyber-black">
      {/* Global Noise Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <Navbar />

      <main>
        <Hero />
        <Projects />

        {/* About Section Placeholder */}
        <section
          id="about"
          className="py-24 px-6 bg-cyber-black relative overflow-hidden"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -inset-4 border border-cyber-neon-pink/20 animate-pulse" />
              <div className="aspect-square bg-cyber-dark border border-cyber-neon-pink/50 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-cyber-neon-pink/20 font-black text-9xl select-none">
                  BIO
                </div>
                {/* Add an image here later */}
              </div>
            </div>

            <div>
              <h2 className="text-4xl font-black mb-8 cyber-text-glow-pink">
                SYSTEM_SPECS
              </h2>
              <div className="space-y-6 font-mono text-gray-400">
                <p>
                  <span className="text-cyber-neon-pink mr-2">{">"}</span>I am a
                  digital architect specializing in the construction of
                  immersive web environments. My code is optimized for
                  performance and aesthetic impact.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 border border-white/5 bg-white/5">
                    <p className="text-xs text-cyber-neon-blue mb-1">
                      CORE_SKILLS
                    </p>
                    <p className="text-sm text-white">
                      REACT, TYPESCRIPT, NODE.JS
                    </p>
                  </div>
                  <div className="p-4 border border-white/5 bg-white/5">
                    <p className="text-xs text-cyber-neon-green mb-1">UPTIME</p>
                    <p className="text-sm text-white">99.9% EFFICIENCY</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section Placeholder */}
        <section
          id="contact"
          className="py-24 px-6 bg-cyber-dark border-t border-white/5"
        >
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-black mb-8 cyber-text-glow">
              ESTABLISH_CONNECTION
            </h2>
            <p className="font-mono text-gray-400 mb-12">
              Ready to start a new project or just want to say hello? My
              terminal is always open.
            </p>
            <a
              href="mailto:hello@cyber.sys"
              className="inline-block px-12 py-4 border-2 border-cyber-neon-blue text-cyber-neon-blue font-cyber font-bold hover:bg-cyber-neon-blue hover:text-cyber-black transition-all duration-300 shadow-[0_0_20px_rgba(0,243,255,0.3)]"
            >
              SEND_SIGNAL
            </a>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-white/5 text-center font-mono text-xs text-gray-600">
        <p>© 2025 USER_01.SYS // ALL RIGHTS RESERVED // ENCRYPTED_BY_VITE</p>
      </footer>
    </div>
  );
}

export default App;
