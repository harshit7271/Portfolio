import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    role: "QA and AI Automation Engineer",
    company: "Bling Cloud",
    location: "Remote, San Francisco USA",
    period: "May 2026 - Present",
    description: [
      "Specializing in QA automation and integrating AI-driven testing workflows.",
      "Developing scalable automation frameworks to ensure high-quality software delivery.",
      "Working on AI automation solutions for cloud-based systems."
    ]
  },
  {
    role: "Full-Stack AI/ML Intern",
    company: "Caprae Capital Partners",
    period: "Oct - Dec | 2025",
    description: [
      "Gained hands-on experience to MLOps practices including CI/CD, containerization and MLOps pipeline.",
      "Collaborated with senior engineers on cloud deployment (AWS, Docker) and ensured reproducible production pipelines, reducing deployment time by 35%.",
      "Gained hands on experience with integrating LLMs with our system and UI."
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 relative bg-cyber-black/50">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-16">
          <h2 className="text-3xl font-bold neon-text-cyan shrink-0">./Experience</h2>
          <div className="h-px flex-1 bg-cyber-cyan/30"></div>
        </div>

        <div className="relative border-l-2 border-cyber-cyan/20 ml-4 md:ml-8 pl-8 md:pl-12 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Timeline Node */}
              <div className="absolute -left-[41px] md:-left-[57px] top-0 w-6 h-6 rounded-full bg-cyber-black border-2 border-cyber-cyan shadow-[0_0_10px_#00f3ff] flex items-center justify-center">
                <Briefcase size={12} className="text-cyber-cyan" />
              </div>

              <div className="cyber-card group">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-cyber-cyan">{exp.role}</h3>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                      <p className="text-cyber-purple font-mono">{exp.company}</p>
                      {exp.location && <span className="text-xs text-gray-500 italic hidden sm:inline">// {exp.location}</span>}
                      {exp.location && <span className="text-xs text-gray-500 italic sm:hidden">{exp.location}</span>}
                    </div>
                  </div>
                  <span className="text-sm font-mono text-gray-500 bg-cyber-purple/5 px-3 py-1 border border-cyber-purple/20 rounded-full whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>
                
                <ul className="space-y-3 font-mono text-sm text-gray-400">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-cyber-cyan">{'>'}</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
