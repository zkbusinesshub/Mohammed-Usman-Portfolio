import { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Gallery from './components/Gallery';
import Achievements from './components/Achievements';
import FunFacts from './components/FunFacts';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative min-h-screen text-white bg-[#030712] selection:bg-blue-600/30 selection:text-blue-200 antialiased font-sans">
      {/* 1. Animated Particle Canvas Background */}
      <ParticleBackground />

      {/* 2. Sticky Glassmorphism Header */}
      <Navbar />

      {/* 3. Main Content Segments */}
      <main className="relative z-10 w-full overflow-hidden">
        {/* Full-screen Hero Banner */}
        <Hero />
        
        {/* Professional About Me Section */}
        <About />

        {/* Milestones Timeline */}
        <Education />

        {/* Dynamic Skills Panel */}
        <Skills />

        {/* Multi-category Project Portfolio */}
        <Projects />

        {/* Expandable Photo Lightbox Gallery */}
        <Gallery />

        {/* Numerical Stat Accomplishments */}
        <Achievements />

        {/* Bento Passion Fact Sheets */}
        <FunFacts />

        {/* Form & Social Gateway */}
        <Contact />
      </main>

      {/* 4. Elegant Credit Signature Footer */}
      <Footer />

      {/* 5. Floating Back-To-Top Trigger */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 p-3 rounded-xl border border-white/10 bg-neutral-900/60 backdrop-blur-md text-neutral-400 hover:text-white hover:border-blue-500/30 hover:bg-blue-600/10 transition-all duration-300 shadow-xl cursor-pointer z-50 ${
          showBackToTop ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0 pointer-events-none'
        }`}
        aria-label="Back to Top"
      >
        <ChevronUp size={20} className="animate-bounce" />
      </button>
    </div>
  );
}
