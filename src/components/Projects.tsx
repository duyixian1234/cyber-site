import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: "01",
    title: "NEURAL_NET_V2",
    desc: "AI-driven data visualization platform for deep learning models.",
    tags: ["REACT", "THREE.JS", "PYTHON"],
    color: "blue",
  },
  {
    id: "02",
    title: "VOID_OS",
    desc: "Minimalist terminal-based operating system for the modern hacker.",
    tags: ["RUST", "WASM", "TYPESCRIPT"],
    color: "pink",
  },
  {
    id: "03",
    title: "GLITCH_MARKET",
    desc: "Decentralized marketplace for digital artifacts and glitch art.",
    tags: ["SOLIDITY", "NEXT.JS", "TAILWIND"],
    color: "green",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 bg-cyber-dark relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-16">
          <h2 className="text-4xl font-black cyber-text-glow">PROJECTS</h2>
          <div className="h-[2px] flex-grow bg-gradient-to-r from-cyber-neon-blue to-transparent" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-cyber-black border border-white/10 p-6 hover:border-cyber-neon-blue/50 transition-all duration-500"
            >
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyber-neon-blue opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyber-neon-blue opacity-0 group-hover:opacity-100 transition-opacity" />

              <span className="text-cyber-neon-blue font-mono text-xs mb-2 block">
                PROJECT_ID: {project.id}
              </span>

              <h3 className="text-2xl font-bold mb-4 group-hover:text-cyber-neon-blue transition-colors">
                {project.title}
              </h3>

              <p className="text-gray-400 text-sm mb-6 font-mono leading-relaxed">
                {project.desc}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-2 py-1 border border-white/20 text-white/60 font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4">
                <a
                  href="#"
                  className="text-white/40 hover:text-cyber-neon-blue transition-colors"
                >
                  <Github size={20} />
                </a>
                <a
                  href="#"
                  className="text-white/40 hover:text-cyber-neon-pink transition-colors"
                >
                  <ExternalLink size={20} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
