import { motion } from 'motion/react';
import { educationHistory } from '../data';
import LucideIcon from './LucideIcon';

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 md:px-12 relative overflow-hidden border-t border-white/[0.02]">
      {/* Background spot */}
      <div className="absolute bottom-[20%] left-[-5%] w-[250px] h-[250px] rounded-full bg-indigo-500/5 blur-[80px] -z-10 pointer-events-none" />

      <div className="max-w-5xl mx-auto space-y-16">
        {/* Header Block */}
        <div className="flex flex-col items-center text-center space-y-4">
          <h2 className="font-display text-xs uppercase tracking-[0.25em] text-blue-400 font-semibold">
            My Journey
          </h2>
          <p className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white max-w-2xl">
            Education Timeline
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" />
        </div>

        {/* Timeline container */}
        <div className="relative max-w-3xl mx-auto pl-6 md:pl-12 border-l-2 border-neutral-800 space-y-12 py-4">
          {educationHistory.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative group"
            >
              {/* Pulsing dot on timeline */}
              <div className="absolute -left-[31px] md:-left-[55px] top-1.5 w-4 h-4 rounded-full bg-neutral-950 border-2 border-blue-500 flex items-center justify-center group-hover:border-blue-400 transition-colors">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 group-hover:bg-blue-400 group-hover:scale-125 transition-all" />
              </div>

              {/* Box container */}
              <div className="glass-panel p-6 md:p-8 rounded-2xl border border-white/5 bg-gradient-to-br from-neutral-950/40 to-neutral-900/10 group-hover:border-blue-500/20 transition-all duration-300 shadow-lg">
                {/* Duration Badge */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-neutral-800 bg-neutral-900 text-neutral-400 font-mono text-xs mb-4">
                  <LucideIcon name="Clock" className="w-3.5 h-3.5 text-blue-400" />
                  {edu.duration}
                </div>

                {/* Degree & Inst */}
                <div className="space-y-1 mb-4">
                  <h3 className="font-display text-lg md:text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                    {edu.degree}
                  </h3>
                  <p className="font-sans text-sm text-neutral-400 font-medium flex items-center gap-1.5">
                    <LucideIcon name="GraduationCap" className="text-neutral-500" size={16} />
                    {edu.institution}
                  </p>
                </div>

                {/* Main description */}
                <p className="font-sans text-neutral-400 text-sm leading-relaxed mb-4 font-light">
                  {edu.description}
                </p>

                {/* Accomplishments sub bullets */}
                {edu.achievements && edu.achievements.length > 0 && (
                  <div className="border-t border-white/5 pt-4 mt-2">
                    <h4 className="text-xs uppercase tracking-wider text-neutral-500 font-mono font-semibold mb-3">
                      Key Learnings & Milestones
                    </h4>
                    <ul className="space-y-2">
                      {edu.achievements.map((ach, aIdx) => (
                        <li key={aIdx} className="flex items-start gap-2.5 text-neutral-300 text-sm font-light">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500/60 shrink-0" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
