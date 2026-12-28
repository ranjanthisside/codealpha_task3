import { motion } from 'framer-motion';
import { PROFICIENCY } from '../data/portfolioData';
import { EASE_SMOOTH } from './MotionPrimitives';
import { SpiderMark } from './SpiderMark';

export function ProficiencySection() {
  return (
    <section id="proficiency" className="df-divider py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left proficiency progress bars (classic developerFolio section) */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.65, ease: EASE_SMOOTH }}
          className="lg:col-span-7"
        >
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-50 mb-10">
            Proficiency
          </h2>

          <div className="space-y-6">
            {PROFICIENCY.map((item, index) => (
              <div key={item.stack}>
                <div className="flex items-center justify-between gap-4 mb-2">
                  <span className="text-sm sm:text-base font-medium text-slate-200">
                    {item.stack}
                  </span>
                  <span className="font-mono text-xs text-[#a39598]">
                    {item.percentage}%
                  </span>
                </div>
                <div className="h-3.5 w-full rounded-full bg-[#0d1f3c]/75 overflow-hidden border border-white/6">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: item.percentage / 100 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.9,
                      delay: index * 0.08,
                      ease: EASE_SMOOTH,
                    }}
                    style={{ transformOrigin: '0% 50%' }}
                    className={`h-full rounded-full ${
                      item.tone === 'navy'
                        ? 'bg-gradient-to-r from-[#173466] via-[#2563eb] to-[#3b82f6]'
                        : 'bg-gradient-to-r from-[#990711] via-[#e50914] to-[#ff4d5a]'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right clean Spider-Man web emblem card */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.65, delay: 0.1, ease: EASE_SMOOTH }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="df-card relative w-full max-w-[380px] aspect-square rounded-3xl p-8 flex flex-col items-center justify-center text-center overflow-hidden">
            {/* Subtle concentric web rings */}
            <svg
              viewBox="0 0 240 240"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full text-white/[0.06]"
            >
              <circle cx="120" cy="120" r="38" stroke="currentColor" strokeWidth="1" />
              <circle cx="120" cy="120" r="68" stroke="currentColor" strokeWidth="1" />
              <circle cx="120" cy="120" r="98" stroke="currentColor" strokeWidth="1" />
              <line x1="120" y1="0" x2="120" y2="240" stroke="currentColor" strokeWidth="1" />
              <line x1="0" y1="120" x2="240" y2="120" stroke="currentColor" strokeWidth="1" />
              <line x1="35" y1="35" x2="205" y2="205" stroke="currentColor" strokeWidth="1" />
              <line x1="205" y1="35" x2="35" y2="205" stroke="currentColor" strokeWidth="1" />
            </svg>

            <div className="relative z-10 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-[#e50914]/15 border border-[#e50914]/40 text-[#e50914] shadow-[0_0_40px_-8px_rgba(229,9,20,0.55)] mb-5">
              <SpiderMark className="w-11 h-11" />
            </div>
            <h3 className="relative z-10 text-xl font-bold text-slate-50">
              Clean Code &amp; Solid Architecture
            </h3>
            <p className="relative z-10 mt-2 text-sm text-[#a39598] max-w-[260px] leading-relaxed">
              Balancing backend reliability in Java &amp; Node with smooth, responsive React UIs.
            </p>
            <div className="relative z-10 mt-5 flex items-center gap-2 text-xs font-mono">
              <span className="rounded-full bg-[#e50914]/15 border border-[#e50914]/35 px-3 py-1 text-[#ff4d5a]">
                13 Core Skills
              </span>
              <span className="rounded-full bg-[#0d1f3c] border border-blue-500/35 px-3 py-1 text-blue-300">
                4 Live Projects
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
