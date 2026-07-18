import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { skillsList } from '../data';
import LucideIcon from './LucideIcon';

type SkillCategory = 'all' | 'frontend' | 'backend' | 'data' | 'tools';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');

  const categories = [
    { id: 'all', label: 'All Skills' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'data', label: 'Data Science' },
    { id: 'tools', label: 'Tools & Analytics' },
  ];

  const filteredSkills = skillsList.filter((skill) => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'data') {
      return skill.category === 'data' || skill.name === 'Python';
    }
    if (activeCategory === 'tools') {
      return skill.category === 'tools';
    }
    return skill.category === activeCategory;
  });

  return (
    <section id="skills" className="py-24 px-6 md:px-12 relative overflow-hidden border-t border-white/[0.02]">
      {/* Light highlights */}
      <div className="absolute top-[20%] right-[10%] w-[250px] h-[250px] rounded-full bg-blue-500/5 blur-[90px] -z-10 pointer-events-none" />

      <div className="max-w-5xl mx-auto space-y-16">
        {/* Header Block */}
        <div className="flex flex-col items-center text-center space-y-4">
          <h2 className="font-display text-xs uppercase tracking-[0.25em] text-blue-400 font-semibold">
            Expertise
          </h2>
          <p className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white max-w-2xl">
            Skills & Competencies
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" />
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 max-w-xl mx-auto border-b border-white/5 pb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as SkillCategory)}
              className={`px-5 py-2.5 rounded-full font-medium text-xs tracking-wider uppercase transition-all duration-300 border cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-blue-600/10 text-blue-400 border-blue-500/30'
                  : 'bg-neutral-900/40 text-neutral-400 border-transparent hover:text-white hover:bg-neutral-900'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid layout of animated skill cards */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="glass-panel p-6 rounded-2xl border border-white/5 bg-gradient-to-br from-neutral-950/50 to-neutral-900/30 group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/15 flex items-center justify-center text-blue-400 group-hover:border-blue-500/30 transition-all">
                      <LucideIcon name={skill.iconName} className="text-blue-400" size={18} />
                    </div>
                    <span className="font-display font-bold text-white text-base">
                      {skill.name}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-semibold text-blue-400 bg-blue-500/10 px-2 py-1 rounded-md">
                    {skill.percentage}%
                  </span>
                </div>

                {/* Animated loading bar */}
                <div className="w-full h-1.5 bg-neutral-900 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
