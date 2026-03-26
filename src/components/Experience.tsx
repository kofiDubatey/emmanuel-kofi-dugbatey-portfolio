import { motion } from 'motion/react';
import { EXPERIENCE } from '../constants';

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-theme-muted relative overflow-hidden">
      {/* Subtle Background Image */}
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04] grayscale pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1600" 
          alt="" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-[0.3em] text-accent font-bold mb-4"
          >
            Journey
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold"
          >
            Experience & <span className="text-gradient">Leadership</span>
          </motion.h3>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {EXPERIENCE.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1]
              }}
              whileHover={{ scale: 1.02 }}
              className="glass-card p-8 relative group border-l-0 md:border-l-0"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div>
                  <motion.h4 
                    whileHover={{ x: 5 }}
                    className="text-2xl font-bold group-hover:text-accent transition-all"
                  >
                    {exp.role}
                  </motion.h4>
                  <p className="text-accent-teal font-medium">{exp.company}</p>
                </div>
                <motion.span 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: (index * 0.1) + 0.3 }}
                  className="px-4 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-slate-500"
                >
                  {exp.period}
                </motion.span>
              </div>
              <p className="text-slate-400 leading-relaxed mb-6">
                {exp.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {exp.achievements.map((ach, i) => (
                  <motion.span 
                    key={i}
                    initial={{ opacity: 0, y: 5 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: (index * 0.1) + 0.4 + (i * 0.05) }}
                    className="text-[10px] px-2 py-1 rounded-full bg-white/5 border border-white/10 text-slate-400 group-hover:border-accent/30 transition-colors"
                  >
                    {ach}
                  </motion.span>
                ))}
              </div>
              
              {/* Decorative line */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-white/5 overflow-hidden rounded-l-full">
                <motion.div 
                  initial={{ height: 0 }}
                  whileInView={{ height: "100%" }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="w-full bg-accent"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
