import { Terminal, Code, Cpu, Mail, Send } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-md border-b border-cyber-cyan/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 text-cyber-cyan">
          <Terminal size={24} />
          <span className="font-mono font-bold tracking-tighter text-xl">HS_ROOT</span>
        </div>
        
        <div className="hidden md:flex gap-8 font-mono text-sm uppercase">
          <a href="#about" className="hover:text-cyber-cyan transition-colors">./About</a>
          <a href="#experience" className="hover:text-cyber-cyan transition-colors">./Experience</a>
          <a href="#projects" className="hover:text-cyber-cyan transition-colors">./Projects</a>
          <a href="#skills" className="hover:text-cyber-cyan transition-colors">./Skills</a>
          <a href="#blog" className="hover:text-cyber-cyan transition-colors">./Blog</a>
        </div>

        <div className="flex gap-4">
          <a href="https://github.com/harshit7271" target="_blank" rel="noopener noreferrer" title="GitHub" className="text-gray-400 hover:text-cyber-cyan transition-colors">
            <Code size={20} />
          </a>
          <a href="https://www.linkedin.com/in/harshit-singh-40b390286/" target="_blank" rel="noopener noreferrer" title="LinkedIn" className="text-gray-400 hover:text-cyber-cyan transition-colors">
            <Cpu size={20} />
          </a>
          <a href="https://x.com/HarshitSin12380" target="_blank" rel="noopener noreferrer" title="X (Twitter)" className="text-gray-400 hover:text-cyber-cyan transition-colors">
            <Send size={20} className="rotate-[-20deg]" />
          </a>
          <a href="mailto:harshitsingh05893312@gmail.com" title="Email" className="text-gray-400 hover:text-cyber-cyan transition-colors">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
