import { motion, type Variants } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import ParticleBackground from './ParticleBackground';

const Hero = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.5
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
      <ParticleBackground />
      <div className="scanline" />
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-6"
      >
        <motion.h2 
          variants={itemVariants}
          className="text-cyber-cyan font-mono text-sm md:text-lg tracking-[0.3em] mb-4"
        >
          SYSTEM_STATUS: ONLINE
        </motion.h2>
        
        <motion.h1 
          variants={itemVariants}
          data-text="HARSHIT SINGH"
          className="glitch-text text-5xl md:text-8xl font-black mb-6 tracking-tighter"
        >
          HARSHIT SINGH
        </motion.h1>

        <motion.p 
          variants={itemVariants}
          className="text-lg md:text-2xl font-mono text-gray-400 max-w-2xl mx-auto mb-10"
        >
          <span className="text-cyber-purple">{'>'}</span> AI/ML ENGINEER <br />
          <span className="text-cyber-purple">{'>'}</span> COMPUTER VISION
        </motion.p>

        <motion.div 
          variants={itemVariants}
          className="flex flex-col md:flex-row gap-6 justify-center"
        >
          <a href="#projects" className="cyber-button">View_Projects</a>
          <a href="#contact" className="cyber-button !border-cyber-purple !text-cyber-purple hover:!bg-cyber-purple hover:!text-white shadow-[0_0_10px_#b026ff]">Contact_Me</a>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-cyber-cyan">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

export default Hero;
