import { useState, useEffect } from 'react';
import { ArrowDown, Github, Linkedin, Instagram, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { portfolioOwner, typingTitles } from '../data';

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = typingTitles[titleIndex];

    const handleType = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullText) {
          // Pause at end
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === '') {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % typingTitles.length);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIndex, typingSpeed]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="home" 
      className="min-h-screen relative flex items-center justify-center pt-24 pb-16 px-6 overflow-hidden md:px-12"
    >
      {/* Absolute ambient lights behind */}
      <div className="absolute top-[20%] left-[10%] w-[250px] h-[250px] md:w-[450px] md:h-[450px] rounded-full bg-blue-600/10 blur-[80px] -z-10 pointer-events-none animate-pulse" style={{ animationDuration: '6s' }} />
      <div className="absolute bottom-[20%] right-[10%] w-[200px] h-[200px] md:w-[400px] md:h-[400px] rounded-full bg-indigo-600/10 blur-[100px] -z-10 pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />

      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 w-full">
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex-1 text-center md:text-left space-y-6 md:space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/15 bg-blue-500/5 text-blue-400 font-mono text-xs tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
            Available For Opportunities
          </div>

          <div className="space-y-4">
            <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-white leading-[1.1]">
              Hi, I'm <br />
              <span className="bg-gradient-to-r from-white via-blue-200 to-indigo-300 bg-clip-text text-transparent glow-text">
                {portfolioOwner.name}
              </span>
            </h1>

            {/* Typewriter text */}
            <div className="h-8 md:h-10 flex items-center justify-center md:justify-start font-mono text-lg md:text-2xl text-blue-400 font-medium">
              <span>{currentText}</span>
              <span className="w-[3px] h-6 bg-blue-400 ml-1.5 animate-pulse inline-block" />
            </div>
          </div>

          <p className="font-sans text-neutral-400 text-base md:text-lg max-w-lg leading-relaxed font-light">
            An aspiring Data Scientist studying BSc Data Science. Passionate about machine learning, AI-powered systems, clean code, and elegant web development.
          </p>

          {/* Social Links */}
          <div className="flex justify-center md:justify-start items-center gap-4">
            <a 
              href={portfolioOwner.socials.github} 
              target="_blank" 
              rel="noreferrer" 
              className="p-3 rounded-full border border-neutral-800 bg-neutral-900/40 text-neutral-400 hover:text-white hover:border-blue-500/40 hover:bg-blue-600/5 transition-all duration-300"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href={portfolioOwner.socials.linkedin} 
              target="_blank" 
              rel="noreferrer" 
              className="p-3 rounded-full border border-neutral-800 bg-neutral-900/40 text-neutral-400 hover:text-blue-400 hover:border-blue-500/40 hover:bg-blue-600/5 transition-all duration-300"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a 
              href={portfolioOwner.socials.instagram} 
              target="_blank" 
              rel="noreferrer" 
              className="p-3 rounded-full border border-neutral-800 bg-neutral-900/40 text-neutral-400 hover:text-pink-400 hover:border-blue-500/40 hover:bg-blue-600/5 transition-all duration-300"
              aria-label="Instagram Profile"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 pt-2">
            <button
              onClick={() => scrollToSection('about')}
              className="px-6 py-3.5 rounded-xl font-medium text-sm tracking-wide bg-blue-600 hover:bg-blue-500 text-white transition-all duration-300 shadow-lg shadow-blue-600/25 flex items-center gap-2 cursor-pointer group"
            >
              About Me
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="px-6 py-3.5 rounded-xl font-medium text-sm tracking-wide border border-neutral-800 bg-neutral-950/30 text-neutral-300 hover:text-white hover:border-neutral-700 hover:bg-white/5 transition-all duration-300 cursor-pointer"
            >
              My Projects
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="px-6 py-3.5 rounded-xl font-medium text-sm tracking-wide border border-neutral-800 bg-neutral-950/30 text-neutral-300 hover:text-white hover:border-neutral-700 hover:bg-white/5 transition-all duration-300 cursor-pointer"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-6 py-3.5 rounded-xl font-medium text-sm tracking-wide border border-neutral-800 bg-neutral-950/30 text-neutral-300 hover:text-white hover:border-neutral-700 hover:bg-white/5 transition-all duration-300 cursor-pointer"
            >
              Contact
            </button>
          </div>
        </motion.div>

        {/* Profile Image Column */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="flex-1 flex justify-center md:justify-end"
        >
          <div className="relative group">
            {/* Ambient breathing neon rings */}
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 opacity-30 blur-[20px] group-hover:opacity-60 transition duration-1000 group-hover:duration-200 animate-tilt -z-10" />
            <div className="absolute inset-0 rounded-full border border-blue-500/20 group-hover:border-blue-500/50 scale-105 transition-all duration-500 -z-10" />
            
            {/* Image wrapper */}
            <div className="w-[260px] h-[260px] md:w-[360px] md:h-[360px] rounded-full overflow-hidden border-2 border-neutral-800/80 bg-neutral-950 p-2.5">
              <div className="w-full h-full rounded-full overflow-hidden relative">
                <img 
                  src="images/profile.jpg" 
                  alt={portfolioOwner.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                  referrerPolicy="no-referrer"
                />
                {/* Visual Glass Filter overlay on hover */}
                <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-all duration-500" />
              </div>
            </div>
            
            {/* Little floating badges */}
            <div className="absolute -bottom-4 -left-4 glass-panel px-4 py-2 rounded-2xl flex items-center gap-2 shadow-2xl border border-white/5">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
              <span className="font-mono text-xs text-neutral-300">Python & AI</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Scroll Down Arrow */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-neutral-500 hover:text-white transition-colors cursor-pointer" onClick={() => scrollToSection('about')}>
        <span className="font-mono text-xs uppercase tracking-widest">Scroll</span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </div>
    </section>
  );
}
