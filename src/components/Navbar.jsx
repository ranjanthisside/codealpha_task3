import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import { SpiderMark } from './SpiderMark';
import { ThemeSwitcher } from './ThemeSwitcher';

export function Navbar({ version, onVersionChange }) {
  const [activeSection, setActiveSection] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) setActiveSection(visible[0].target.id);
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    setActiveSection(id);
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -72, duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#110608]/94 backdrop-blur-md border-b border-white/8 py-3 shadow-lg shadow-black/40'
          : 'bg-[#110608]/60 backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Signature developerFolio style brand mark */}
        <a
          href="#greeting"
          onClick={(e) => {
            e.preventDefault();
            setActiveSection('');
            if (window.__lenis) {
              window.__lenis.scrollTo(0, { duration: 1.1 });
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="group inline-flex items-center gap-2 text-slate-50 hover:text-white transition-colors"
        >
          <span className="font-mono text-sm text-[#e50914]">&lt;</span>
          <SpiderMark className="w-4 h-4 text-[#e50914] transition-transform duration-200 group-hover:scale-110" />
          <span
            className="text-2xl sm:text-[1.7rem] font-bold tracking-wide leading-none"
            style={{ fontFamily: 'var(--font-signature)' }}
          >
            {PROFILE.name}
          </span>
          <span className="font-mono text-sm text-[#3b82f6]">/&gt;</span>
        </a>

        {/* Single-row right navigation + version switcher dropdown */}
        <div className="hidden lg:flex items-center gap-3">
          <nav aria-label="Primary navigation" className="flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`relative px-3 py-2 text-[0.88rem] font-medium rounded-md transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-[#d4d0d2] hover:text-white hover:bg-[#190a0d]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="dfNavLine"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                      className="absolute left-3 right-3 bottom-1 h-[2px] bg-[#e50914] rounded-full"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <ThemeSwitcher
            version={version}
            onChange={onVersionChange}
            variant="spiderman"
          />
        </div>

        {/* Mobile theme switcher + menu button */}
        <div className="lg:hidden flex items-center gap-2">
          <ThemeSwitcher
            version={version}
            onChange={onVersionChange}
            variant="spiderman"
          />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 bg-[#190a0d] text-slate-100"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll progress web line (red to deep dark blue) */}
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#e50914] via-[#ff4d5a] to-[#2563eb]"
      />

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mx-4 mt-3 rounded-xl bg-[#190a0d] border border-[#e50914]/25 p-2 flex flex-col gap-1 shadow-2xl"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#e50914]/20 text-white border-l-2 border-[#e50914]'
                      : 'text-[#d4d0d2] hover:bg-[#210d12] hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
