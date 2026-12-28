import { motion } from 'framer-motion';
import { Cloud, Database, Globe, Layers, Server } from 'lucide-react';
import { SKILL_GROUPS, WHAT_I_DO } from '../data/portfolioData';
import { EASE_SMOOTH } from './MotionPrimitives';
import { SkillIcon } from './SkillIcon';

const ARCH_LAYERS = [
  { label: 'Frontend', tech: 'React.js · JavaScript', icon: Globe, tone: 'navy' },
  { label: 'Backend APIs', tech: 'Java · Spring Boot · Node.js · Express.js', icon: Server, tone: 'red' },
  { label: 'Event Streaming', tech: 'Apache Kafka', icon: Layers, tone: 'red' },
  { label: 'Data Layer', tech: 'MySQL · MongoDB', icon: Database, tone: 'navy' },
  { label: 'Cloud & VCS', tech: 'AWS · Git · GitHub', icon: Cloud, tone: 'red' },
];

export function SkillsSection() {
  return (
    <section id="skills" className="df-divider py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left interactive architecture diagram — fade up + fade in */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.65, ease: EASE_SMOOTH }}
          className="lg:col-span-5 order-2 lg:order-1"
        >
          <div className="df-card relative rounded-2xl p-6 sm:p-7 overflow-hidden">
            {/* Faint corner glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#e50914]/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -left-12 w-40 h-40 rounded-full bg-[#0d1f3c]/60 blur-3xl"
            />

            <p className="relative font-mono text-[11px] uppercase tracking-[0.16em] text-[#a39598] mb-5">
              System Architecture Flow
            </p>

            <div className="relative space-y-3">
              {/* Vertical connecting thread */}
              <div
                aria-hidden="true"
                className="absolute left-[19px] top-5 bottom-5 w-px bg-gradient-to-b from-[#2563eb] via-[#e50914] to-[#2563eb]/60"
              />

              {ARCH_LAYERS.map((layer, index) => {
                const Icon = layer.icon;
                const isNavy = layer.tone === 'navy';
                return (
                  <motion.div
                    key={layer.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.07,
                      ease: EASE_SMOOTH,
                    }}
                    className="df-glass-pill relative flex items-center gap-4 rounded-xl px-3.5 py-3 transition-colors"
                  >
                    <span
                      className={`relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                        isNavy
                          ? 'bg-[#0d1f3c] border-blue-500/40 text-blue-300'
                          : 'bg-[#2a0a0e] border-[#e50914]/45 text-[#ff4d5a]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-100 leading-tight">
                        {layer.label}
                      </div>
                      <div className="text-xs font-mono text-[#a39598] truncate mt-0.5">
                        {layer.tech}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right content: What I do + categorized software skills */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE_SMOOTH }}
          className="lg:col-span-7 order-1 lg:order-2"
        >
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-50">
            {WHAT_I_DO.title}
          </h2>
          <p className="mt-3 text-sm sm:text-[0.95rem] font-medium uppercase tracking-[0.06em] text-[#a39598]">
            {WHAT_I_DO.subtitle}
          </p>

          {/* Categorized skills grid — super readable for recruiters */}
          <div className="mt-8 space-y-4">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4 pb-3.5 border-b border-white/6 last:border-b-0"
              >
                <span className="sm:w-48 shrink-0 text-xs font-mono uppercase tracking-[0.1em] text-[#ff4d5a]">
                  {group.title}
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill) => (
                    <motion.span
                      key={skill.name}
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.16 }}
                      className="df-glass-pill inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium text-slate-200 hover:text-white transition-colors"
                    >
                      <SkillIcon
                        iconKey={skill.iconKey}
                        className="w-4 h-4 shrink-0"
                        style={{ color: skill.color }}
                      />
                      <span>{skill.name}</span>
                    </motion.span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* DeveloperFolio iconic lightning bullet list */}
          <ul className="mt-8 space-y-3">
            {WHAT_I_DO.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-2.5 text-sm sm:text-base text-[#d4d0d2] leading-relaxed"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                <span className="text-[#e50914] mt-0.5 shrink-0" aria-hidden="true">
                  ⚡
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
