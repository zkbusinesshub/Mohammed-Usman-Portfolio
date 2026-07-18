import React from 'react';
import { Heart } from 'lucide-react';
import { portfolioOwner } from '../data';

export default function Footer() {
  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="py-12 border-t border-white/[0.04] bg-neutral-950/20 relative z-10">
      <div className="max-w-5xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Copyright */}
        <div className="text-center md:text-left space-y-1">
          <p className="font-sans text-sm text-neutral-400 font-light">
            © 2026 <span className="text-white font-medium">{portfolioOwner.name}</span>. All Rights Reserved.
          </p>
          <p className="font-sans text-xs text-neutral-500 font-light">
            BSc Data Science & Artificial Intelligence Portfolio.
          </p>
        </div>

        {/* Center: Branding Logo */}
        <a 
          href="#home" 
          onClick={handleLogoClick}
          className="font-display font-semibold text-sm tracking-widest text-neutral-400 hover:text-white transition-colors uppercase cursor-pointer"
        >
          Back To Top
        </a>

        {/* Right Side: Credit */}
        <div className="flex items-center gap-1.5 font-sans text-sm text-neutral-400 font-light">
          <span>Designed with</span>
          <Heart size={14} className="text-red-500 fill-red-500 animate-pulse" />
          <span>& excellence</span>
        </div>

      </div>
    </footer>
  );
}
