import { motion } from 'framer-motion';

const skillCategories = [
  {
    name: "Languages & Logic",
    skills: ["Python", "C++", "JavaScript", "TypeScript", "Mathematical Modeling"]
  },
  {
    name: "CV & Deep Learning",
    skills: ["PyTorch", "TensorFlow", "OpenCV", "CNNs", "NLP", "LLMs", "RAG", "LangChain", "Scikit-learn"]
  },
  {
    name: "QA & AI Automation",
    skills: ["Deep Eval", "Selenium", "Pytest", "Playwright", "FastAPI", "Pydantic"]
  },
  {
    name: "MLOps & Infrastructure",
    skills: ["Docker", "CI/CD", "AWS", "Modal", "Git", "GitHub", "Streamlit", "React.js"]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 relative bg-cyber-black/50">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-16">
          <h2 className="text-3xl font-bold neon-text-cyan shrink-0">./Tech_Stack</h2>
          <div className="h-px flex-1 bg-cyber-cyan/30"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {skillCategories.map((cat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-cyber-purple font-mono mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-cyber-purple animate-pulse"></span>
                {cat.name}
              </h3>
              
              <div className="flex flex-wrap gap-3">
                {cat.skills.map((skill, i) => (
                  <motion.span
                    key={i}
                    whileHover={{ scale: 1.1, color: '#00f3ff', borderColor: '#00f3ff' }}
                    className="px-4 py-2 bg-black border border-gray-800 text-gray-400 font-mono text-sm transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
