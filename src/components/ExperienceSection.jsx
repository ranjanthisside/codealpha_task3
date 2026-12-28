import { motion } from 'framer-motion';
import { EXPERIENCE } from '../data/portfolioData';
import { EASE_SMOOTH } from './MotionPrimitives';

export function ExperienceSection() {
  return (
    <section id="experience" className="df-divider py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: EASE_SMOOTH }}
          className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-50 mb-12"
        >
          Experiences
        </motion.h2>

        {/* Classic developerFolio colored-banner experience cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {EXPERIENCE.map((item, idx) => {
            const isNavy = item.banner === 'navy';
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.65, delay: idx * 0.1, ease: EASE_SMOOTH }}
                className="df-card rounded-2xl overflow-hidden flex flex-col"
              >
                {/* Colored header banner */}
                <div
                  className={`relative h-28 flex items-center justify-center ${
                    isNavy
                      ? 'bg-gradient-to-br from-[#0d1f3c] via-[#132c57] to-[#190a0d]'
                      : 'bg-gradient-to-br from-[#8f060f] via-[#e50914] to-[#190a0d]'
                  }`}
                >
                  <span className="text-lg font-bold tracking-wide text-white/95">
                    {item.company}
                  </span>

                  {/* Overlapping circular badge */}
                  <div
                    className={`absolute -bottom-9 left-1/2 -translate-x-1/2 inline-flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border-4 border-[#190a0d] font-display text-lg font-extrabold text-white shadow-xl ${
                      isNavy ? 'bg-[#173466]' : 'bg-[#c8101a]'
                    }`}
                  >
                    {item.initials}
                  </div>
                </div>

                {/* Body */}
                <div className="pt-14 px-6 pb-7 sm:px-7 text-center flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-slate-50">{item.role}</h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#ff4d5a]">
                    {item.date}
                  </p>
                  <p
                    className="mt-4 text-sm sm:text-[0.96rem] text-[#d4d0d2] leading-relaxed"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {item.description}
                  </p>

                  <ul
                    className="mt-5 space-y-2 text-left text-sm text-[#a39598] border-t border-white/8 pt-4"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span className="text-[#e50914] mt-0.5 shrink-0">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
