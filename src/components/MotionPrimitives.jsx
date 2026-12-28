import { motion } from 'framer-motion';

export const EASE_SMOOTH = [0.22, 1, 0.36, 1];

/**
 * Shared fade-up + fade-in animation preset for cards across the portfolio.
 */
export const CARD_FADE_UP = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.14 },
};

export function FadeUpCard({ delay = 0, className = '', children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: EASE_SMOOTH }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({ index, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.58, ease: EASE_SMOOTH }}
      className="max-w-2xl mb-12"
    >
      {index && (
        <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] uppercase text-red-400 mb-3">
          <span className="w-4 h-[1.5px] bg-red-500" aria-hidden="true" />
          {index}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-50 leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base text-slate-400 leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
