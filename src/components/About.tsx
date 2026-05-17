import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="h-px flex-1 bg-cyber-purple/30"></div>
          <h2 className="text-3xl font-bold neon-text-purple">./About_Me</h2>
          <div className="h-px flex-1 bg-cyber-purple/30"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="cyber-card font-mono text-gray-300 leading-relaxed overflow-hidden"
        >
          <div className="flex gap-2 mb-4 border-b border-cyber-purple/20 pb-2">
            <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
            <span className="text-xs ml-2 opacity-50 italic">harshit@portfolio: ~</span>
          </div>

          <p className="mb-4">
            <span className="text-cyber-cyan font-bold">harshit:~$</span> cat summary.txt
          </p>
          
          <div className="space-y-4">
            <p>
              AI/ML Engineer with full-stack capabilities, specializing in bringing models from research to production. 
              Experienced in the complete ML lifecycle: data collection, model training (PyTorch/TensorFlow), and deployment on cloud platforms.
            </p>
            <p>
              Combines a mathematical mindset with practical software engineering (FastAPI/Python) to build scalable, 
              production-ready AI systems that solve tangible business problems.
            </p>
          </div>

          <div className="mt-8 flex gap-4">
             <div className="p-4 bg-cyber-cyan/5 border border-cyber-cyan/20 rounded">
                <h4 className="text-cyber-cyan text-sm mb-1 uppercase tracking-tighter">Location</h4>
                <p className="text-white">Varanasi, India</p>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
