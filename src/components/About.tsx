import { motion } from 'motion/react';
import { Microscope, Brain, Rocket, Award } from 'lucide-react';
import GithubStats from './GithubStats';
import vsInterface from '../assets/vs-interface.jpg';

export default function About() {
  const highlights = [
    {
      icon: Brain,
      title: "Systems Thinking",
      text: "Approaching healthcare challenges with a holistic engineering mindset."
    },
    {
      icon: Rocket,
      title: "Research to Production",
      text: "Bridging the gap between academic research and real-world deployment."
    },
    {
      icon: Award,
      title: "Leadership",
      text: "AI & Digitalization Lead at IAST, driving innovation at scale."
    },
    {
      icon: Microscope,
      title: "Technical Depth",
      text: "Deep expertise in medical imaging and intelligent systems."
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm uppercase tracking-[0.3em] text-accent font-bold mb-4">About Me</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Bridging Biomedical <br />
              Engineering with <span className="text-gradient">AI Innovation</span>
            </h3>
            
            <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
              <p>
                As a Biomedical Engineer and AI Developer, I specialize in building intelligent systems 
                that solve complex healthcare problems. My journey is defined by a commitment to 
                transforming theoretical research into production-ready systems that impact lives.
              </p>
              <p>
                With experience as the AI & Digitalization Lead at IAST and research tenure at WACCBIP, 
                I've developed a unique perspective on the intersection of medical imaging, 
                digital innovation, and full-stack systems building.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-8 mt-12">
              {highlights.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl glass-card flex items-center justify-center text-accent">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-500">{item.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden glass-card p-2">
              <img 
                src={vsInterface}
                alt="VS Code workspace showing active software development"
                className="w-full h-full object-cover object-left-top rounded-2xl hover:scale-[1.02] transition-all duration-700"
              />
            </div>
            
            {/* Floating Stats Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-6 -left-6 glass-card p-4 flex items-center gap-4"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-accent bg-gradient-to-br from-accent to-accent-teal text-sm font-bold text-white">
                EKD
              </div>
              <div>
                <div className="text-xl font-bold text-accent">10+</div>
                <div className="text-[10px] uppercase tracking-widest text-slate-500">Projects Deployed</div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="absolute -top-6 -right-6 glass-card p-4 flex items-center gap-4"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-accent-teal bg-[var(--bg-muted)] text-xs font-bold text-accent-teal">
                AI
              </div>
              <div>
                <div className="text-xl font-bold text-accent-teal">AI</div>
                <div className="text-[10px] uppercase tracking-widest text-slate-500">Lead @ IAST</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
        
        <GithubStats />
      </div>
    </section>
  );
}
