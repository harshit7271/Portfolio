import { motion } from 'framer-motion';
import { BookOpen, ExternalLink } from 'lucide-react';

const Blog = () => {
  return (
    <section id="blog" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-16">
          <div className="h-px flex-1 bg-cyber-cyan/30"></div>
          <h2 className="text-3xl font-bold neon-text-cyan shrink-0">./Publications</h2>
          <div className="h-px flex-1 bg-cyber-cyan/30"></div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="cyber-card group cursor-pointer"
          onClick={() => window.open("https://medium.com/@harshitsingh05893312/mathematical-approach-toward-deep-learning-11e46c30d1d9", "_blank")}
        >
          <div className="flex items-start gap-6">
            <div className="p-4 bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan rounded hidden md:block">
              <BookOpen size={32} />
            </div>
            
            <div className="flex-1">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-2xl font-bold text-white group-hover:text-cyber-cyan transition-colors">
                  The Mathematical approach toward Deep Learning
                </h3>
                <ExternalLink size={20} className="text-gray-500 group-hover:text-cyber-cyan transition-colors shrink-0 ml-4" />
              </div>
              
              <p className="text-gray-300 font-mono text-sm mb-4">
                Exploring the fundamental mathematical principles that drive modern neural networks and deep learning architectures. Published on Medium.
              </p>
              
              <div className="flex gap-4 text-xs font-mono uppercase tracking-widest text-cyber-purple">
                <span>#Mathematics</span>
                <span>#DeepLearning</span>
                <span>#NeuralNetworks</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;
