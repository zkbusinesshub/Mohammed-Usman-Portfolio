import { motion } from 'motion/react';
import { portfolioOwner, whatIDoList } from '../data';
import LucideIcon from './LucideIcon';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 relative overflow-hidden border-t border-white/[0.02]">
      {/* Subtle blurred ambient spot */}
      <div className="absolute top-[40%] right-[-10%] w-[300px] h-[300px] rounded-full bg-blue-500/5 blur-[90px] -z-10 pointer-events-none" />

      <div className="max-w-5xl mx-auto space-y-16">
        {/* Header Block */}
        <div className="flex flex-col items-center text-center space-y-4">
          <h2 className="font-display text-xs uppercase tracking-[0.25em] text-blue-400 font-semibold">
            About Me
          </h2>
          <p className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white max-w-2xl">
            Passionate about data, learning, and crafting digital excellence.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" />
        </div>

        {/* Introduction Panel */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-2 space-y-6">
            <p className="font-sans text-lg text-neutral-300 leading-relaxed font-light">
              {portfolioOwner.aboutMe}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="glass-panel p-4 rounded-xl flex items-center gap-3 border border-white/5">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/15">
                  <LucideIcon name="MapPin" className="text-blue-400" size={18} />
                </div>
                <div>
                  <div className="text-xs text-neutral-400 uppercase tracking-wider font-mono">Location</div>
                  <div className="text-sm font-medium text-white">Open to Global Remote</div>
                </div>
              </div>
              <div className="glass-panel p-4 rounded-xl flex items-center gap-3 border border-white/5">
                <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/15">
                  <LucideIcon name="User" className="text-indigo-400" size={18} />
                </div>
                <div>
                  <div className="text-xs text-neutral-400 uppercase tracking-wider font-mono">Interest</div>
                  <div className="text-sm font-medium text-white">AI Agents, Data Mining</div>
                </div>
              </div>
            </div>
          </div>

          {/* Side card - Quick stats / Quote */}
          <div className="glass-panel p-6 md:p-8 rounded-3xl border border-white/5 flex flex-col justify-between space-y-6 bg-gradient-to-br from-neutral-900/40 to-neutral-950/40 relative overflow-hidden group">
            {/* Spotlight */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-xl group-hover:bg-blue-500/10 transition-colors" />
            
            <span className="text-blue-400 font-mono text-3xl font-bold leading-none">“</span>
            <p className="font-sans text-neutral-300 text-sm italic font-light leading-relaxed">
              The goal of data science is to turn data into information, and information into insight. AI then gives us the leverage to scale those insights.
            </p>
            <div className="border-t border-white/5 pt-4">
              <div className="text-sm font-semibold text-white">Mohammed Usman Pathan</div>
              <div className="text-xs text-neutral-500 font-mono">BSc Data Science Student</div>
            </div>
          </div>
        </div>

        {/* What I'm Doing Section */}
        <div className="space-y-8">
          <div className="text-center md:text-left">
            <h3 className="font-display text-xl font-bold tracking-tight text-white flex items-center gap-2 justify-center md:justify-start">
              <LucideIcon name="BookOpenCheck" className="text-blue-400" size={20} />
              What I'm Doing
            </h3>
            <p className="font-sans text-sm text-neutral-500 mt-2 font-light">
              Current areas of active study, creation, and professional development.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whatIDoList.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="glass-panel glass-panel-hover p-6 rounded-2xl border border-white/5 flex flex-col space-y-4"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-500/5 border border-blue-500/10 flex items-center justify-center text-blue-400 group-hover:border-blue-500/30 transition-all">
                  <LucideIcon name={item.iconName} className="text-blue-400" size={22} />
                </div>
                <div className="space-y-2">
                  <h4 className="font-display text-base font-semibold text-white">
                    {item.title}
                  </h4>
                  <p className="font-sans text-sm text-neutral-400 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
