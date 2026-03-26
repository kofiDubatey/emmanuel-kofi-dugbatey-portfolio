import { motion } from 'motion/react';
import { PROJECTS } from '../constants';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm uppercase tracking-[0.3em] text-accent font-bold mb-4"
            >
              Portfolio
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold"
            >
              Featured <span className="text-gradient">Systems</span>
            </motion.h3>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-slate-500 max-w-sm"
          >
            Showcasing real-world impact through deployed AI and biomedical engineering solutions.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="group glass-card overflow-hidden flex flex-col relative hover:shadow-2xl hover:shadow-accent/5 hover:-translate-y-2 transition-all duration-500"
            >
              <div className="relative aspect-video overflow-hidden bg-primary/20">
                <motion.img 
                  src={project.image} 
                  alt={project.title}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onLoad={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.opacity = '1';
                  }}
                  style={{ opacity: 0, transition: 'opacity 0.5s ease-in-out' }}
                />
                {/* Loading Skeleton Pulse */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_2s_infinite] pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-60 group-hover:opacity-0 transition-opacity duration-500" />
                
                {/* Hover Overlay with Links */}
                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center gap-4 backdrop-blur-[2px]">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    className="flex flex-col items-center gap-4"
                  >
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn-primary py-2 px-6 rounded-full text-sm font-bold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
                    >
                      Live Demo <ExternalLink className="w-4 h-4" />
                    </a>
                    <div className="flex gap-3 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-700 delay-75">
                      <a 
                        href="#" 
                        className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-white hover:bg-accent hover:border-accent transition-all"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                      <a 
                        href={project.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-white hover:bg-accent hover:border-accent transition-all"
                      >
                        <ArrowUpRight className="w-5 h-5" />
                      </a>
                    </div>
                  </motion.div>
                </div>
              </div>

              <div className="p-8 flex-grow flex flex-col relative z-10">
                <motion.div 
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ delay: (index * 0.1) + 0.3 }}
                  className="flex items-center gap-3 mb-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300">
                    <project.icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-2xl font-bold group-hover:text-accent transition-colors">{project.title}</h4>
                </motion.div>

                <motion.p 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: (index * 0.1) + 0.4 }}
                  className="text-slate-400 mb-6 line-clamp-2"
                >
                  {project.description}
                </motion.p>

                <div className="space-y-4 mb-8">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: (index * 0.1) + 0.5 }}
                  >
                    <span className="text-[10px] uppercase tracking-widest text-slate-500 block mb-2">Impact</span>
                    <p className="text-sm text-slate-300 italic">"{project.impact}"</p>
                  </motion.div>
                  <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: (index * 0.1) + 0.6 }}
                    className="flex flex-wrap gap-2"
                  >
                    {project.tech.map((t, i) => (
                      <span key={i} className="text-[10px] px-2 py-1 rounded bg-white/5 border border-white/10 text-slate-400 group-hover:border-accent/30 transition-colors">
                        {t}
                      </span>
                    ))}
                  </motion.div>
                </div>

                <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                  <motion.a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    whileHover={{ x: 5 }}
                    className="text-sm font-semibold text-accent flex items-center gap-2 transition-all"
                  >
                    Live Demo <ExternalLink className="w-4 h-4" />
                  </motion.a>
                  <motion.a 
                    href="#" 
                    whileHover={{ scale: 1.2, color: "#fff" }}
                    className="text-slate-500 transition-colors"
                  >
                    <Github className="w-5 h-5" />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <a href="https://github.com" className="btn-secondary inline-flex items-center gap-2">
            <Github className="w-5 h-5" />
            Explore More on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
