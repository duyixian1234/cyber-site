import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Grid */}
      <div className="absolute inset-0 cyber-grid opacity-20" />

      {/* Scanline Effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="w-full h-1 bg-cyber-neon-blue/10 animate-scanline shadow-[0_0_15px_rgba(0,243,255,0.5)]" />
      </div>

      <div className="relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-cyber-neon-blue font-mono text-sm mb-4 tracking-[0.3em] animate-flicker">
            [ INITIALIZING SYSTEM... ]
          </h2>

          <h1
            className="text-6xl md:text-8xl font-black mb-6 glitch-text cyber-text-glow"
            data-text="CYBER_DESIGNER"
          >
            CYBER_DESIGNER
          </h1>

          <p className="max-w-2xl mx-auto text-gray-400 font-mono text-lg mb-10 leading-relaxed">
            Crafting digital experiences in the neon-lit void. Specializing in{" "}
            <span className="text-cyber-neon-pink">Full-Stack Development</span>{" "}
            and
            <span className="text-cyber-neon-green">Cybernetic UI/UX</span>.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-cyber-neon-blue text-cyber-black font-cyber font-bold cyber-border hover:bg-transparent hover:text-cyber-neon-blue transition-all duration-300"
            >
              ENTER_SYSTEM
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 border border-cyber-neon-pink text-cyber-neon-pink font-cyber font-bold hover:bg-cyber-neon-pink/10 transition-all duration-300"
            >
              VIEW_SOURCE
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 left-10 hidden lg:block">
        <div className="font-mono text-[10px] text-cyber-neon-blue/40 space-y-1">
          <p>LAT: 35.6895° N</p>
          <p>LNG: 139.6917° E</p>
          <p>STATUS: ONLINE</p>
        </div>
      </div>

      <div className="absolute bottom-10 right-10 hidden lg:block">
        <div className="w-32 h-32 border border-cyber-neon-blue/20 rounded-full flex items-center justify-center animate-spin-slow">
          <div className="w-24 h-24 border border-cyber-neon-pink/20 rounded-full animate-reverse-spin" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
