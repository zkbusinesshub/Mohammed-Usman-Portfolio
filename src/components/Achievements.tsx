import { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';
import { achievementsList } from '../data';
import LucideIcon from './LucideIcon';

interface CounterProps {
  target: number;
  duration?: number;
}

function AnimatedCounter({ target, duration = 1500 }: CounterProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = elementRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const increment = target / (duration / 16); // 60 FPS
    let timer: number;

    const updateCount = () => {
      start += increment;
      if (start >= target) {
        setCount(target);
        cancelAnimationFrame(timer);
      } else {
        setCount(Math.floor(start));
        timer = requestAnimationFrame(updateCount);
      }
    };

    timer = requestAnimationFrame(updateCount);

    return () => cancelAnimationFrame(timer);
  }, [hasStarted, target, duration]);

  return <span ref={elementRef}>{count}</span>;
}

export default function Achievements() {
  return (
    <section className="py-20 px-6 md:px-12 relative overflow-hidden bg-neutral-950/40 border-t border-white/[0.02]">
      {/* Light highlights */}
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[120px] -z-10 pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {achievementsList.map((ach) => (
            <div
              key={ach.id}
              className="glass-panel p-6 rounded-2xl border border-white/5 bg-gradient-to-br from-neutral-950/60 to-neutral-900/10 flex flex-col items-center text-center space-y-4 group hover:border-blue-500/25 transition-all"
            >
              {/* Icon widget */}
              <div className="w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/15 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                <LucideIcon name={ach.iconName} className="text-blue-400" size={20} />
              </div>

              {/* Counter number */}
              <div className="font-display text-3xl md:text-4xl font-extrabold text-white tracking-tight flex items-baseline">
                <AnimatedCounter target={ach.count} />
                <span className="text-blue-400 font-mono text-2xl font-semibold ml-0.5">
                  {ach.suffix}
                </span>
              </div>

              {/* Label */}
              <span className="font-sans text-xs uppercase tracking-widest text-neutral-400 font-medium">
                {ach.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
