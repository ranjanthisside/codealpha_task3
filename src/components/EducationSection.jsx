import { motion } from 'framer-motion';
import { EDUCATION } from '../data/portfolioData';
import { EASE_SMOOTH } from './MotionPrimitives';

export function EducationSection() {
  return (
    <section id="education" className="df-divider py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: EASE_SMOOTH }}
          className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-50 mb-12"
        >
          Education
        </motion.h2>

        <div className="space-y-6">
          {EDUCATION.map((edu, index) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.65, delay: index * 0.1, ease: EASE_SMOOTH }}
              className="df-card group relative rounded-2xl overflow-hidden p-6 sm:p-7"
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-7">
                {/* Circular institution logo badge (classic developerFolio layout) */}
                <div
                  className={`shrink-0 inline-flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-white p-2 shadow-xl border-2 overflow-hidden ${edu.accent === 'navy'
                    ? 'border-blue-500/60 shadow-blue-950/50'
                    : 'border-[#e50914]/65 shadow-red-950/50'
                    }`}
                >
                  <img
                    src={edu.logo}
                    alt={`${edu.institution} logo`}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-50">
                    {edu.institution}
                  </h3>
                  <p className="mt-1 text-base sm:text-lg font-semibold text-[#d4d0d2]">
                    {edu.degree}
                  </p>
                  <p className="mt-1 text-sm font-mono text-[#a39598]">
                    {edu.duration} · {edu.location}
                  </p>
                  <p
                    className="mt-3 text-sm sm:text-base text-[#d4d0d2]/90 max-w-3xl leading-relaxed"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {edu.description}
                  </p>
                </div>
              </div>

              {/* DeveloperFolio expanding underline accent border */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-transparent overflow-hidden">
                <span
                  aria-hidden="true"
                  className={`absolute inset-y-0 left-0 w-0 group-hover:w-full transition-all duration-500 ease-out ${edu.accent === 'navy'
                    ? 'bg-gradient-to-r from-[#2563eb] to-[#e50914]'
                    : 'bg-gradient-to-r from-[#e50914] to-[#2563eb]'
                    }`}
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
