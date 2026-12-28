import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { SmoothScroll } from './components/SmoothScroll';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SkillsSection } from './components/SkillsSection';
import { ProficiencySection } from './components/ProficiencySection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SwingingSpiderMan } from './components/SwingingSpiderMan';
import { NeoversePortfolio } from './themes/neoverse/NeoversePortfolio';
import { TerminalPortfolio } from './themes/terminal/TerminalPortfolio';

const STORAGE_KEY = 'portfolio_version_default_spiderman';
const VALID_VERSIONS = new Set(['spiderman', 'neoverse', 'terminal']);

const FAVICONS = {
  spiderman: '/assets/spider-favicon.svg?v=3',
  neoverse: '/assets/neoverse-favicon.svg?v=2',
  terminal: '/assets/terminal-favicon.svg?v=1',
};

export default function App() {
  const [version, setVersion] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return VALID_VERSIONS.has(saved) ? saved : 'spiderman';
    } catch {
      return 'spiderman';
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, version);
    } catch {
      // ignore storage errors
    }

    const iconHref = FAVICONS[version] || FAVICONS.spiderman;
    document.querySelectorAll('link[rel*="icon"]').forEach((link) => {
      link.setAttribute('href', iconHref);
    });
  }, [version]);

  const handleVersionChange = (nextVersion) => {
    if (nextVersion === version || !VALID_VERSIONS.has(nextVersion)) return;
    setVersion(nextVersion);
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <AnimatePresence mode="wait">
          {version === 'neoverse' ? (
            <motion.div
              key="neoverse"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
            >
              <NeoversePortfolio
                version={version}
                onVersionChange={handleVersionChange}
              />
            </motion.div>
          ) : version === 'terminal' ? (
            <motion.div
              key="terminal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
            >
              <TerminalPortfolio
                version={version}
                onVersionChange={handleVersionChange}
              />
            </motion.div>
          ) : (
            <motion.div
              key="spiderman"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="min-h-screen flex flex-col"
            >
              <Navbar version={version} onVersionChange={handleVersionChange} />
              <main className="flex-1">
                <Hero />
                <SkillsSection />
                <ProficiencySection />
                <EducationSection />
                <ExperienceSection />
                <ProjectsSection />
                <ContactSection />
              </main>
              <Footer />
            </motion.div>
          )}
        </AnimatePresence>
        {version === 'spiderman' && <SwingingSpiderMan />}
      </SmoothScroll>
    </MotionConfig>
  );
}
