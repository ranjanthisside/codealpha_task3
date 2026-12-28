import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, MapPin } from 'lucide-react';
import { FaEnvelope, FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { SiLeetcode } from 'react-icons/si';
import { PROFILE } from '../data/portfolioData';
import { EASE_SMOOTH } from './MotionPrimitives';

const SOCIAL_BUTTONS = [
  { icon: FaGithub, href: PROFILE.socials.github, label: 'GitHub', bg: '#24292f' },
  { icon: FaLinkedinIn, href: PROFILE.socials.linkedin, label: 'LinkedIn', bg: '#0a66c2' },
  { icon: FaEnvelope, href: PROFILE.socials.email, label: 'Email', bg: '#e50914' },
  { icon: SiLeetcode, href: PROFILE.socials.leetcode, label: 'LeetCode', bg: '#ffa116' },
];

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="df-divider py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left circular profile photo with Spider-Man red & deep dark blue ring */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.65, ease: EASE_SMOOTH }}
          className="lg:col-span-4 flex justify-start"
        >
          <div className="relative p-1.5 rounded-full bg-gradient-to-br from-[#e50914] via-[#450a0f] to-[#173466] shadow-[0_0_50px_-10px_rgba(229,9,20,0.45)]">
            <div className="h-64 w-64 sm:h-72 sm:w-72 lg:h-80 lg:w-80 rounded-full overflow-hidden bg-[#110608] border-2 border-[#110608]">
              <img
                src={PROFILE.avatar}
                alt={`${PROFILE.name} profile photo`}
                loading="lazy"
                className="h-full w-full object-cover object-top scale-[1.06]"
              />
            </div>
          </div>
        </motion.div>

        {/* Right written contact details */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.65, delay: 0.1, ease: EASE_SMOOTH }}
          className="lg:col-span-8"
        >
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-50">
            Reach Out to me!
          </h2>
          <p className="mt-3 text-sm sm:text-base uppercase tracking-[0.06em] text-[#a39598]">
            Discuss a project or just want to say hi? My inbox is open for all.
          </p>

          <p
            className="mt-6 text-lg sm:text-xl font-medium text-[#d4d0d2] max-w-2xl leading-relaxed"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            &ldquo;{PROFILE.role} | Java, Spring Boot, Kafka, React.js, Node.js, AWS, MySQL &amp; MongoDB&rdquo;
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm sm:text-base text-[#d4d0d2]">
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#e50914]" />
              {PROFILE.location}
            </span>
            <span>
              Open for opportunities:{' '}
              <strong className="text-white">{PROFILE.openForOpportunities}</strong>
            </span>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.socials.email}
              className="text-base sm:text-lg font-medium text-white hover:text-[#ff4d5a] transition-colors break-all"
            >
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#190a0d] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[#e50914]/50 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#ff4d5a]" />
                  Copy Email
                </>
              )}
            </button>
          </div>

          {/* Circular social icons matching developerFolio */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            {SOCIAL_BUTTONS.map(({ icon: Icon, href, label, bg }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                aria-label={label}
                whileHover={{ y: -3, scale: 1.07 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white border border-white/15 shadow-lg"
                style={{ backgroundColor: bg }}
              >
                <Icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
