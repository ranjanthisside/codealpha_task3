import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SpiderMark } from './SpiderMark';

export function Footer() {
  const [showTop, setShowTop] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setShowTop(scrollTop > 360);
      setProgress(docHeight > 0 ? Math.min(1, scrollTop / docHeight) : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  return (
    <>
      <footer className="df-divider py-10 text-center">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col items-center gap-2">
          <div className="inline-flex items-center gap-2 text-sm text-[#d4d0d2]">
            <span>Built by</span>
            <SpiderMark className="w-4 h-4 text-[#e50914]" />
            <span className="font-semibold text-white">{PROFILE.name}</span>
          </div>
          <p className="text-xs text-[#a39598]">
            &copy; 2026 All rights reserved.
          </p>
        </div>
      </footer>

      {/* Floating back-to-top button with crimson progress ring */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            aria-label="Back to top"
            onClick={() => {
              if (window.__lenis) {
                window.__lenis.scrollTo(0, { duration: 1.1 });
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            initial={{ opacity: 0, scale: 0.88, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 10 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#190a0d]/95 border border-white/14 text-white shadow-xl backdrop-blur-md hover:text-[#ff4d5a] transition-colors cursor-pointer"
          >
            <svg
              className="absolute inset-0 -rotate-90 w-11 h-11"
              viewBox="0 0 44 44"
              aria-hidden="true"
            >
              <circle
                cx="22"
                cy="22"
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="2"
              />
              <circle
                cx="22"
                cy="22"
                r={radius}
                fill="none"
                stroke="#e50914"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
              />
            </svg>
            <ArrowUp className="w-4 h-4 relative z-10" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
