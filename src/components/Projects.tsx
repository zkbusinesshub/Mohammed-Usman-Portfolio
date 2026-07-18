import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, ExternalLink, X, Globe, Terminal } from 'lucide-react';
import { projectsList } from '../data';
import { Project } from '../types';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'data-science' | 'web-dev' | 'ai'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'data-science', label: 'Data Science' },
    { id: 'web-dev', label: 'Web Dev' },
    { id: 'ai', label: 'Artificial Intelligence' },
  ];

  const filteredProjects = projectsList.filter((proj) => {
    if (activeCategory === 'all') return true;
    return proj.category === activeCategory;
  });

  return (
    <section id="projects" className="py-24 px-6 md:px-12 relative overflow-hidden border-t border-white/[0.02]">
      {/* Light highlights */}
      <div className="absolute bottom-[10%] left-[10%] w-[350px] h-[350px] rounded-full bg-blue-600/5 blur-[120px] -z-10 pointer-events-none animate-pulse" />

      <div className="max-w-5xl mx-auto space-y-16">
        {/* Header Block */}
        <div className="flex flex-col items-center text-center space-y-4">
          <h2 className="font-display text-xs uppercase tracking-[0.25em] text-blue-400 font-semibold">
            My Work
          </h2>
          <p className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white max-w-2xl">
            Featured Digital Projects
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" />
        </div>

        {/* Categories Tab bar */}
        <div className="flex flex-wrap justify-center gap-2 max-w-xl mx-auto border-b border-white/5 pb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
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

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj) => (
              <motion.div
                layout
                key={proj.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="glass-panel rounded-3xl overflow-hidden border border-white/5 bg-gradient-to-br from-neutral-950/60 to-neutral-900/20 group hover:border-blue-500/30 transition-all flex flex-col h-full cursor-pointer shadow-xl shadow-black/30"
                onClick={() => setSelectedProject(proj)}
              >
                {/* Image Section */}
                <div className="h-52 w-full overflow-hidden relative">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-750 grayscale group-hover:grayscale-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />
                  
                  {/* Category Pill */}
                  <span className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-widest bg-blue-600/10 border border-blue-500/25 px-2.5 py-1 rounded-full text-blue-400 font-semibold backdrop-blur-md">
                    {proj.category.replace('-', ' ')}
                  </span>
                </div>

                {/* Info Section */}
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {proj.title}
                    </h3>
                    <p className="font-sans text-neutral-400 text-sm leading-relaxed font-light line-clamp-3">
                      {proj.description}
                    </p>
                  </div>

                  {/* Footer elements: Tech Stack & Action links */}
                  <div className="space-y-4 pt-4 border-t border-white/5">
                    {/* Tech tag list */}
                    <div className="flex flex-wrap gap-1.5">
                      {proj.techStack.slice(0, 4).map((tech) => (
                        <span key={tech} className="font-mono text-[10px] bg-neutral-900 text-neutral-400 border border-neutral-800 px-2 py-0.5 rounded-md">
                          {tech}
                        </span>
                      ))}
                      {proj.techStack.length > 4 && (
                        <span className="font-mono text-[10px] bg-neutral-900 text-blue-400 border border-blue-500/10 px-2 py-0.5 rounded-md font-semibold">
                          +{proj.techStack.length - 4} more
                        </span>
                      )}
                    </div>

                    {/* Buttons */}
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xs text-blue-400 group-hover:underline flex items-center gap-1 font-medium">
                        View Details
                        <ExternalLink size={12} />
                      </span>
                      
                      <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 rounded-lg border border-neutral-800 bg-neutral-900 text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors"
                          title="GitHub Source"
                        >
                          <Github size={16} />
                        </a>
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 rounded-lg border border-neutral-800 bg-neutral-900 text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors"
                          title="Live Demo"
                        >
                          <Globe size={16} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Detailed Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            {/* Modal Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-neutral-950/80 backdrop-blur-md"
            />

            {/* Modal Content container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="glass-panel w-full max-w-2xl rounded-3xl overflow-hidden relative shadow-2xl border border-white/10 z-10 bg-neutral-950 flex flex-col max-h-[85vh]"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full border border-neutral-800 bg-neutral-900/60 text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors z-20 cursor-pointer"
                aria-label="Close modal"
              >
                <X size={16} />
              </button>

              <div className="overflow-y-auto p-6 md:p-8 space-y-6">
                {/* Visual Image Banner */}
                <div className="h-64 rounded-2xl overflow-hidden relative border border-white/5">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/10 to-transparent" />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest bg-blue-500/15 border border-blue-500/25 px-2.5 py-1 rounded-full text-blue-400 font-semibold">
                      {selectedProject.category.replace('-', ' ')}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                </div>

                {/* Descriptions */}
                <div className="space-y-4 text-neutral-300 font-sans text-sm md:text-base leading-relaxed font-light">
                  <p className="font-semibold text-white">Project Overview</p>
                  <p>{selectedProject.description}</p>
                  {selectedProject.longDescription && (
                    <>
                      <p className="font-semibold text-white pt-2">Technical Implementation</p>
                      <p className="text-neutral-400">{selectedProject.longDescription}</p>
                    </>
                  )}
                </div>

                {/* Tech specifications */}
                <div className="space-y-3 pt-4 border-t border-white/5">
                  <p className="font-semibold text-white text-sm">Technologies Utilized</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech) => (
                      <span key={tech} className="font-mono text-xs bg-neutral-900 text-neutral-300 border border-neutral-800 px-3 py-1 rounded-lg">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Modal footer links */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/5">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 min-w-[140px] text-center font-semibold text-sm py-3.5 px-4 rounded-xl bg-neutral-900 border border-neutral-800 text-white hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
                  >
                    <Github size={16} />
                    View Source Code
                  </a>
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 min-w-[140px] text-center font-semibold text-sm py-3.5 px-4 rounded-xl bg-blue-600 text-white hover:bg-blue-500 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20"
                  >
                    <Globe size={16} />
                    Launch Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
