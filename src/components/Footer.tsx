import { Code, Cpu, Mail, Globe, Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="py-24 px-6 border-t border-cyber-cyan/10">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-black mb-8 neon-text-cyan glitch-text" data-text="GET IN TOUCH">GET IN TOUCH</h2>
        
        <p className="text-gray-300 font-mono mb-12 max-w-xl mx-auto">
          Currently seeking new opportunities in AI/ML and Full-Stack development. 
          My inbox is always open for interesting projects or a simple 'hello'.
        </p>

        <div className="flex justify-center gap-6 mb-16">
          <a href="https://github.com/harshit7271" target="_blank" rel="noopener noreferrer" className="p-4 bg-black border border-cyber-cyan/20 rounded hover:border-cyber-cyan transition-all group">
            <Code className="text-gray-400 group-hover:text-cyber-cyan transition-colors" size={24} />
          </a>
          <a href="https://www.linkedin.com/in/harshit-singh-40b390286/" target="_blank" rel="noopener noreferrer" className="p-4 bg-black border border-cyber-purple/20 rounded hover:border-cyber-purple transition-all group">
            <Cpu className="text-gray-400 group-hover:text-cyber-purple transition-colors" size={24} />
          </a>
          <a href="https://x.com/HarshitSin12380" target="_blank" rel="noopener noreferrer" className="p-4 bg-black border border-cyber-cyan/20 rounded hover:border-cyber-cyan transition-all group">
            <Send className="text-gray-400 group-hover:text-cyber-cyan transition-colors rotate-[-20deg]" size={24} />
          </a>
          <a href="mailto:harshitsingh05893312@gmail.com" className="p-4 bg-black border border-cyber-purple/20 rounded hover:border-cyber-purple transition-all group">
            <Mail className="text-gray-400 group-hover:text-cyber-purple transition-colors" size={24} />
          </a>
          <a href="https://medium.com/@harshitsingh05893312" target="_blank" rel="noopener noreferrer" className="p-4 bg-black border border-cyber-cyan/20 rounded hover:border-cyber-cyan transition-all group">
            <Globe className="text-gray-400 group-hover:text-cyber-cyan transition-colors" size={24} />
          </a>
        </div>

        <div className="font-mono text-xs text-gray-600 space-y-2">
          <p>© 2026 HARSHIT SINGH // ALL_RIGHTS_RESERVED</p>
          <p>BUILT_WITH: REACT + TAILWIND + GSAP</p>
          <p className="flex items-center justify-center gap-1">
             <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
             SYSTEM_STATUS: NOMINAL
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
