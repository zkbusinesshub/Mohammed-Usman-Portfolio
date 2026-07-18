import { motion } from 'motion/react';
import { funFactsList } from '../data';
import LucideIcon from './LucideIcon';

export default function FunFacts() {
  return (
    <section className="py-24 px-6 md:px-12 relative overflow-hidden border-t border-white/[0.02]">
      {/* Absolute ambient glow */}
      <div className="absolute top-[40%] right-[15%] w-[250px] h-[250px] rounded-full bg-blue-500/5 blur-[80px] -z-10 pointer-events-none" />

      <div className="max-w-5xl mx-auto space-y-16">
        {/* Header Block */}
        <div className="flex flex-col items-center text-center space-y-4">
          <h2 className="font-display text-xs uppercase tracking-[0.25em] text-blue-400 font-semibold">
            Passions & Mindset
          </h2>
          <p className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white max-w-2xl">
            Fun Facts & Core Interests
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" />
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {funFactsList.map((item, index) => {
            // Give specific cards different grid spans for an authentic Bento Grid layout
            const isLargeCard = index === 1 || index === 2;
            const gridClass = isLargeCard 
              ? 'sm:col-span-2 lg:col-span-1' 
              : 'sm:col-span-1';

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`glass-panel glass-panel-hover p-6 md:p-8 rounded-3xl border border-white/5 bg-gradient-to-br from-neutral-950/50 to-neutral-900/10 flex flex-col justify-between space-y-6 ${gridClass} group`}
              >
                {/* Header icon */}
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/15 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                  <LucideIcon name={item.iconName} className="text-blue-400" size={18} />
                </div>

                {/* Main fact */}
                <p className="font-sans text-neutral-300 text-sm md:text-base leading-relaxed font-light">
                  {item.fact}
                </p>

                {/* Subtext label */}
                <div className="border-t border-white/5 pt-4">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 font-bold block">
                    Passion Point 0{index + 1}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
