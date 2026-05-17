import { motion } from 'framer-motion';
import { ExternalLink, Code } from 'lucide-react';

const projects = [
  {
    title: "Audio CNN Classifier",
    tech: ["PyTorch", "FastAPI", "CNN", "Librosa", "Docker"],
    description: "Designed and trained a custom ResNet-style CNN from scratch on the ESC-50 dataset achieving 83% accuracy. Deployed serverless inference pipeline.",
    github: "https://github.com/harshit7271/Audio-cnn-classifier",
    live: "#"
  },
  {
    title: "AI Music Generation",
    tech: ["PyTorch", "FastAPI", "ACE-Step", "Qwen 2.5", "Modal"],
    description: "Build a Music Generation platform that generates music, lyrics and thumbnails from prompts using ACE-Step and Qwen 2.5 LLM.",
    github: "https://github.com/harshit7271/AI-Music-Generator",
    live: "#"
  },
  {
    title: "Object Detection OpenCV",
    tech: ["Python", "Computer Vision", "CNN", "OpenCV", "TensorFlow"],
    description: "Engineered custom dataset using OpenCV and Raspberry Pi. Trained a lightweight CNN for low-latency inference.",
    github: "https://github.com/harshit7271/computer-vision-with-embedded-ML",
    live: "#"
  },
  {
    title: "Telco Churn Prediction",
    tech: ["Python", "Scikit-learn", "FastAPI", "EDA"],
    description: "Developed an end-to-end ML pipeline to predict telecom customer churn. Achieved 84% accuracy through feature engineering.",
    github: "https://github.com/harshit7271/Telco-Customer-Churn-Prediction-Model",
    live: "#"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-16">
          <div className="h-px flex-1 bg-cyber-purple/30"></div>
          <h2 className="text-3xl font-bold neon-text-purple shrink-0">./Projects</h2>
          <div className="h-px flex-1 bg-cyber-purple/30"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
              className="cyber-card group"
            >
              <div className="absolute top-0 right-0 p-4 flex gap-4">
                <a href={project.github} target="_blank" rel="noopener noreferrer" title="View Source" className="text-gray-500 hover:text-cyber-cyan transition-colors">
                  <Code size={20} />
                </a>
                <a href={project.live} target="_blank" rel="noopener noreferrer" title="Live Demo" className="text-gray-500 hover:text-cyber-cyan transition-colors">
                  <ExternalLink size={20} />
                </a>
              </div>

              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyber-cyan transition-colors">
                {project.title}
              </h3>
              
              <p className="text-gray-400 font-mono text-sm mb-6 line-clamp-3">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((t, i) => (
                  <span key={i} className="text-[10px] uppercase font-mono px-2 py-1 bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple rounded">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
