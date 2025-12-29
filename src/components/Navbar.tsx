import { motion } from "framer-motion";
import { Terminal, Cpu, Code, Mail } from "lucide-react";

const Navbar = () => {
  const navItems = [
    { name: "ABOUT", icon: <Cpu size={18} />, href: "#about" },
    { name: "PROJECTS", icon: <Code size={18} />, href: "#projects" },
    { name: "CONTACT", icon: <Mail size={18} />, href: "#contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 w-full z-50 bg-cyber-black/80 backdrop-blur-md border-b border-cyber-neon-blue/30"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Terminal className="text-cyber-neon-blue animate-pulse" />
          <span className="font-cyber font-bold text-xl tracking-tighter cyber-text-glow">
            USER_01<span className="text-cyber-neon-pink">.SYS</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="flex items-center gap-2 text-sm font-cyber hover:text-cyber-neon-blue transition-colors group"
            >
              <span className="text-cyber-neon-pink group-hover:animate-flicker">
                {item.icon}
              </span>
              {item.name}
            </a>
          ))}
        </div>

        <div className="md:hidden">
          {/* Mobile menu button could go here */}
        </div>
      </div>
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyber-neon-blue to-transparent opacity-50" />
    </motion.nav>
  );
};

export default Navbar;
