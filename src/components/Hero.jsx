import { motion } from 'framer-motion';
import { FaEnvelope, FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { SiLeetcode } from 'react-icons/si';
import { PROFILE } from '../data/portfolioData';
import { EASE_SMOOTH } from './MotionPrimitives';
import { CornerWeb } from './SpiderMark';

const SOCIAL_BUTTONS = [
  { icon: FaGithub, href: PROFILE.socials.github, label: 'GitHub', bg: '#24292f', ring: 'rgba(255,255,255,0.18)' },
  { icon: FaLinkedinIn, href: PROFILE.socials.linkedin, label: 'LinkedIn', bg: '#0a66c2', ring: 'rgba(10,102,194,0.45)' },
  { icon: FaEnvelope, href: PROFILE.socials.email, label: 'Email', bg: '#e50914', ring: 'rgba(229,9,20,0.5)' },
  { icon: SiLeetcode, href: PROFILE.socials.leetcode, label: 'LeetCode', bg: '#ffa116', ring: 'rgba(255,161,22,0.45)' },
];

export function Hero() {
  return (
    <section
      id="greeting"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-x-clip"
    >
      {/* Subtle architectural spider-web corner watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[260px] sm:w-[380px] text-[#e50914]/[0.08]"
      >
        <CornerWeb className="w-full h-auto" />
      </div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left greeting column — classic developerFolio layout */}
        <div className="lg:col-span-7">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_SMOOTH }}
            className="text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold tracking-tight text-slate-50 leading-[1.12]"
          >
            {PROFILE.greetingTitle}{' '}
            <span className="wave-hand" role="img" aria-label="waving hand">

            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_SMOOTH }}
            className="mt-6 text-lg sm:text-[1.22rem] text-[#d4d0d2] leading-[1.68] max-w-xl font-normal"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {PROFILE.greetingSubtitle}
          </motion.p>

          {/* DeveloperFolio signature circular social buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE_SMOOTH }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            {SOCIAL_BUTTONS.map(({ icon: Icon, href, label, bg, ring }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                aria-label={label}
                whileHover={{ y: -3, scale: 1.07 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white shadow-lg transition-shadow"
                style={{ backgroundColor: bg, border: `1px solid ${ring}` }}
              >
                <Icon className="w-5 h-5" />
              </motion.a>
            ))}
          </motion.div>

          {/* Side-by-side developerFolio CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: EASE_SMOOTH }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="df-btn-primary inline-flex items-center justify-center rounded-md px-7 py-3.5 text-sm"
            >
              Contact Me
            </a>
            <a
              href="#projects"
              className="df-btn-secondary inline-flex items-center justify-center rounded-md px-7 py-3.5 text-sm"
            >
              See My Projects
            </a>
          </motion.div>
        </div>

        {/* Right illustration column — blends seamlessly into #110608 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14, ease: EASE_SMOOTH }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative w-full max-w-[440px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-full bg-gradient-to-tr from-[#0d1f3c]/50 via-transparent to-[#e50914]/20 blur-3xl"
            />
            <img
              src="/assets/hero-dev.jpg"
              alt="Stylized software developer illustration"
              className="relative w-full h-auto rounded-2xl blend-illustration"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
