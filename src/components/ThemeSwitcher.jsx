import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Layers } from 'lucide-react';

export const PORTFOLIO_VERSIONS = [
  {
    id: 'spiderman',
    name: 'Spider-Man',
    subtitle: 'DeveloperFolio · Red / Navy',
    swatch: 'linear-gradient(135deg, #e50914 0%, #110608 55%, #173466 100%)',
  },
  {
    id: 'neoverse',
    name: 'Editorial Yellow',
    subtitle: 'Typographic · Yellow / Ink',
    swatch: 'linear-gradient(135deg, #ffd60a 0%, #ffd60a 52%, #0a0a0a 52%, #0a0a0a 100%)',
  },
  {
    id: 'terminal',
    name: 'Terminal',
    subtitle: 'CLI / IDE · JetBrains Mono',
    swatch: 'linear-gradient(135deg, #22c55e 0%, #0d1117 60%, #38bdf8 100%)',
  },
];

export function ThemeSwitcher({ version, onChange, variant = 'spiderman' }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const current =
    PORTFOLIO_VERSIONS.find((v) => v.id === version) || PORTFOLIO_VERSIONS[0];

  useEffect(() => {
    if (!open) return;

    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  const isYellow = variant === 'neoverse';
  const isTerm = variant === 'terminal';

  const triggerStyle = isTerm
    ? 'rounded-md bg-[#11161d] border border-[#22c55e]/40 text-emerald-300 font-mono hover:border-[#4ade80] hover:bg-[#151d26]'
    : isYellow
    ? 'rounded-none bg-[#0a0a0a] border-2 border-[#0a0a0a] text-[#ffd60a] font-bold uppercase tracking-wider shadow-[3px_3px_0_#0a0a0a] hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_4px_0_#0a0a0a]'
    : 'rounded-full bg-[#190a0d]/90 border border-[#e50914]/35 text-slate-100 hover:border-[#e50914]/70 hover:bg-[#240d12]';

  const menuStyle = isTerm
    ? 'rounded-md bg-[#0d1117] border border-[#30363d] font-mono shadow-black/80'
    : isYellow
    ? 'rounded-none bg-[#fffdf5] border-2 border-[#0a0a0a] shadow-[6px_6px_0_#0a0a0a]'
    : 'rounded-2xl bg-[#17090d]/96 border border-[#e50914]/30 shadow-black/70 backdrop-blur-xl';

  const selectedStyle = isTerm
    ? 'bg-[#22c55e]/12 border border-[#22c55e]/40'
    : isYellow
    ? 'bg-[#ffd60a] border-2 border-[#0a0a0a]'
    : 'bg-[#e50914]/16 border border-[#e50914]/35';

  const accentIcon = isTerm
    ? 'text-[#4ade80]'
    : isYellow
    ? 'text-[#ffd60a]'
    : 'text-[#ff4d5a]';

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Switch portfolio version"
        className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${triggerStyle}`}
      >
        <span
          className={`h-2.5 w-2.5 rounded-full shrink-0 ${
            isYellow ? 'ring-1 ring-[#ffd60a]/60' : 'ring-1 ring-white/25'
          }`}
          style={{ background: current.swatch }}
          aria-hidden="true"
        />
        <Layers className={`w-3.5 h-3.5 hidden sm:inline ${accentIcon}`} />
        <span>{current.name}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 opacity-80 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            aria-label="Portfolio versions"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute right-0 mt-2.5 w-64 p-1.5 z-[70] shadow-2xl ${menuStyle}`}
          >
            <p
              className={`px-3 pt-2 pb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] ${
                isYellow ? 'text-[#0a0a0a]/65 font-semibold' : 'text-slate-400'
              }`}
            >
              {isTerm ? '--select-theme' : 'Portfolio Version'}
            </p>
            {PORTFOLIO_VERSIONS.map((item) => {
              const selected = item.id === version;
              return (
                <button
                  key={item.id}
                  role="option"
                  aria-selected={selected}
                  type="button"
                  onClick={() => {
                    onChange(item.id);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-2.5 ${
                    isTerm ? 'rounded' : isYellow ? 'rounded-none' : 'rounded-xl'
                  } px-3 py-2.5 text-left transition-colors cursor-pointer ${
                    selected
                      ? selectedStyle
                      : isYellow
                      ? 'border-2 border-transparent hover:bg-[#ffd60a]/35'
                      : 'border border-transparent hover:bg-white/[0.06]'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`h-3.5 w-3.5 rounded-full shrink-0 ${
                        isYellow ? 'border border-[#0a0a0a]' : 'ring-1 ring-white/25'
                      }`}
                      style={{ background: item.swatch }}
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span
                        className={`block text-sm font-bold leading-tight ${
                          isYellow ? 'text-[#0a0a0a]' : 'text-slate-50'
                        }`}
                      >
                        {item.name}
                      </span>
                      <span
                        className={`block text-[11px] truncate mt-0.5 ${
                          isYellow ? 'text-[#0a0a0a]/70' : 'text-slate-400'
                        }`}
                      >
                        {item.subtitle}
                      </span>
                    </span>
                  </span>
                  {selected && (
                    <Check
                      className={`w-4 h-4 shrink-0 ${
                        isYellow ? 'text-[#0a0a0a]' : accentIcon
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
