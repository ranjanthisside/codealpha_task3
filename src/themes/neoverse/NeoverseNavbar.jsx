import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { ThemeSwitcher } from '../../components/ThemeSwitcher';

const YEL_LINKS = [
  { id: 'yel-home', label: 'Home' },
  { id: 'yel-stack', label: 'Stack' },
  { id: 'yel-work', label: 'Work' },
  { id: 'yel-profile', label: 'Profile' },
  { id: 'yel-contact', label: 'Contact' },
];

export function NeoverseNavbar({ version, onVersionChange }) {
  const [active, setActive] = useState('yel-home');
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 32 });

  useEffect(() => {
    const sections = YEL_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const jumpTo = (id) => {
    setMobileOpen(false);
    setActive(id);
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -68, duration: 1.05 });
    else el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="sticky top-0 z-50 bg-[#ffd60a] border-b-2 border-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#yel-home"
          onClick={(e) => {
            e.preventDefault();
            jumpTo('yel-home');
          }}
          className="inline-flex items-baseline gap-1 font-extrabold text-[#0a0a0a] tracking-tight"
        >
          <span className="yel-display text-2xl sm:text-[1.7rem] tracking-normal">
            PRABHAKAR
          </span>
          <span className="font-mono text-xs font-bold">®</span>
        </a>

        <nav aria-label="Editorial navigation" className="hidden md:flex items-center gap-1">
          {YEL_LINKS.map((link) => {
            const isAct = active === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  jumpTo(link.id);
                }}
                className={`px-3 py-1.5 text-xs font-mono font-bold uppercase tracking-wider border-2 transition-colors ${
                  isAct
                    ? 'bg-[#0a0a0a] text-[#ffd60a] border-[#0a0a0a]'
                    : 'border-transparent text-[#0a0a0a] hover:border-[#0a0a0a]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeSwitcher
            version={version}
            onChange={onVersionChange}
            variant="neoverse"
          />
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle menu"
            className="md:hidden inline-flex h-9 w-9 items-center justify-center border-2 border-[#0a0a0a] bg-[#fffdf5] text-[#0a0a0a]"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Crisp ink scroll progress bar */}
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="h-[3px] w-full bg-[#0a0a0a]"
      />

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="md:hidden bg-[#fffdf5] border-t-2 border-[#0a0a0a] px-5 py-3 flex flex-col gap-1"
          >
            {YEL_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  jumpTo(link.id);
                }}
                className="px-3 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#0a0a0a] hover:bg-[#ffd60a]"
              >
                {link.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
