import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Menu,
  X,
} from 'lucide-react';
import { FaEnvelope, FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { SiLeetcode } from 'react-icons/si';
import {
  EDUCATION,
  EXPERIENCE,
  PROFICIENCY,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../../data/portfolioData';
import { SkillIcon } from '../../components/SkillIcon';
import { ThemeSwitcher } from '../../components/ThemeSwitcher';
import { EASE_SMOOTH } from '../../components/MotionPrimitives';
import './terminal.css';

const TERM_NAV = [
  { id: 't-bio', label: 'bio.ts' },
  { id: 't-stack', label: 'stack.ts' },
  { id: 't-projects', label: 'projects/' },
  { id: 't-logs', label: 'logs/' },
  { id: 't-contact', label: 'ping' },
];

const QUICK_CMDS = ['help', 'whoami', 'ls stack', 'ls projects', 'ping', 'clear'];

function TermPane({ title, rightMeta, className = '', children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: EASE_SMOOTH }}
      className={`term-pane rounded-lg overflow-hidden ${className}`}
    >
      {title && (
        <div className="term-pane-header px-4 py-2 flex items-center justify-between gap-2 text-[11px] text-slate-400">
          <div className="flex items-center gap-2 min-w-0">
            <span className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]/80" />
            </span>
            <span className="truncate text-slate-300">{title}</span>
          </div>
          {rightMeta && <span className="shrink-0 text-[10px] text-[#4ade80]">{rightMeta}</span>}
        </div>
      )}
      {children}
    </motion.div>
  );
}

function AsciiBar({ percent }) {
  const filled = Math.round(percent / 10);
  const empty = 10 - filled;
  return (
    <span className="whitespace-nowrap">
      <span className="text-slate-600">[</span>
      <span className="text-[#4ade80]">{'█'.repeat(filled)}</span>
      <span className="text-slate-700">{'░'.repeat(empty)}</span>
      <span className="text-slate-600">]</span>{' '}
      <span className="text-amber-300">{percent}%</span>
    </span>
  );
}

export function TerminalPortfolio({ version, onVersionChange }) {
  const [active, setActive] = useState('t-bio');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cmdInput, setCmdInput] = useState('');
  const [cmdLog, setCmdLog] = useState([
    {
      cmd: 'whoami',
      out: `${PROFILE.name} — ${PROFILE.role}`,
      color: 'text-emerald-300',
    },
    {
      cmd: 'echo $STACK',
      out: 'Java SpringBoot Kafka React Node Express AWS MySQL MongoDB Git',
      color: 'text-sky-300',
    },
  ]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [copied, setCopied] = useState(false);
  const [showTop, setShowTop] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 34 });

  useEffect(() => {
    const sections = TERM_NAV.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 340);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.__lenis?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedProject]);

  const jumpTo = (id) => {
    setMobileOpen(false);
    setActive(id);
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -74, duration: 1.05 });
    else el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setCmdLog([]);
      setCmdInput('');
      return;
    }

    if (cmd === 'theme spiderman' || cmd === 'spiderman') {
      setCmdLog((p) => [...p.slice(-4), { cmd: raw, out: 'Switching theme -> spiderman...', color: 'text-amber-300' }]);
      setCmdInput('');
      window.setTimeout(() => onVersionChange('spiderman'), 250);
      return;
    }

    if (cmd === 'theme neoverse' || cmd === 'neoverse') {
      setCmdLog((p) => [...p.slice(-4), { cmd: raw, out: 'Switching theme -> neoverse...', color: 'text-sky-300' }]);
      setCmdInput('');
      window.setTimeout(() => onVersionChange('neoverse'), 250);
      return;
    }

    let out = `zsh: command not found: ${cmd} (try: help)`;
    let color = 'text-rose-400';

    if (cmd === 'help') {
      out = 'Commands: whoami | ls stack | ls projects | cat edu | ping | theme spiderman | theme neoverse | clear';
      color = 'text-slate-200';
    } else if (cmd === 'whoami') {
      out = `${PROFILE.name} | ${PROFILE.role} | ${PROFILE.location}`;
      color = 'text-emerald-300';
    } else if (cmd === 'ls stack' || cmd === 'stack') {
      out = SKILL_GROUPS.map((g) => `[${g.id}] ${g.items.map((i) => i.name).join(', ')}`).join('  ');
      color = 'text-sky-300';
    } else if (cmd === 'ls projects' || cmd === 'ls' || cmd === 'projects') {
      out = PROJECTS.map((p) => `./${p.id}`).join('   ');
      color = 'text-violet-300';
    } else if (cmd === 'cat edu' || cmd === 'edu') {
      out = 'Haldia Institute of Technology (B.Tech. EE) | J.N.V. Dhanbad (Senior Secondary)';
      color = 'text-amber-200';
    } else if (cmd === 'ping' || cmd === 'contact') {
      out = `64 bytes from ${PROFILE.email}: status=OPEN_TO_OPPORTUNITIES`;
      color = 'text-emerald-300';
    }

    setCmdLog((p) => [...p.slice(-4), { cmd: raw, out, color }]);
    setCmdInput('');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const bioLines = [
    <span key="1"><span className="text-violet-400">export const</span> <span className="text-sky-300">developer</span> = {'{'}</span>,
    <span key="2">{'  '}name: <span className="text-amber-300">&quot;{PROFILE.name}&quot;</span>,</span>,
    <span key="3">{'  '}role: <span className="text-amber-300">&quot;{PROFILE.role}&quot;</span>,</span>,
    <span key="4">{'  '}location: <span className="text-amber-300">&quot;{PROFILE.location}&quot;</span>,</span>,
    <span key="5">{'  '}degree: <span className="text-amber-300">&quot;B.Tech. (Electrical Engineering)&quot;</span>,</span>,
    <span key="6">{'  '}college: <span className="text-amber-300">&quot;Haldia Institute of Technology&quot;</span>,</span>,
    <span key="7">{'  '}openToWork: <span className="text-[#4ade80]">true</span>,</span>,
    <span key="8">{'  '}coreFocus: [<span className="text-amber-300">&quot;Java&quot;</span>, <span className="text-amber-300">&quot;Spring Boot&quot;</span>, <span className="text-amber-300">&quot;Kafka&quot;</span>, <span className="text-amber-300">&quot;React&quot;</span>],</span>,
    <span key="9">{'};'}</span>,
  ];

  const socials = [
    { label: 'github', href: PROFILE.socials.github, icon: FaGithub, cmd: 'open github.com/ranjanthisside' },
    { label: 'linkedin', href: PROFILE.socials.linkedin, icon: FaLinkedinIn, cmd: 'open linkedin.com/in/prabhakarranjan2004' },
    { label: 'leetcode', href: PROFILE.socials.leetcode, icon: SiLeetcode, cmd: 'open leetcode.com/u/prabhakarranjan2004' },
    { label: 'email', href: PROFILE.socials.email, icon: FaEnvelope, cmd: `mailto ${PROFILE.email}` },
  ];

  return (
    <div data-version="terminal" className="min-h-screen flex flex-col">
      {/* Minimal IDE / shell top bar */}
      <header className="sticky top-0 z-50 bg-[#0a0e12]/95 backdrop-blur-md border-b border-[#212832]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <a
            href="#t-top"
            onClick={(e) => {
              e.preventDefault();
              if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.05 });
              else window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-100 hover:text-[#4ade80] transition-colors"
          >
            <span className="text-[#4ade80]">$</span>
            <span>~/prabhakar</span>
          </a>

          <nav aria-label="Terminal navigation" className="hidden md:flex items-center gap-1">
            {TERM_NAV.map((item) => {
              const isAct = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    jumpTo(item.id);
                  }}
                  className={`px-3 py-1.5 text-xs rounded border transition-colors ${
                    isAct
                      ? 'bg-[#11161d] border-[#22c55e]/50 text-[#4ade80]'
                      : 'border-transparent text-slate-400 hover:text-slate-100 hover:bg-[#11161d]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeSwitcher
              version={version}
              onChange={onVersionChange}
              variant="terminal"
            />
            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label="Toggle menu"
              className="md:hidden inline-flex h-8 w-8 items-center justify-center rounded border border-[#30363d] text-slate-300"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Phosphor green reading progress line */}
        <motion.div
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="h-[1.5px] w-full bg-gradient-to-r from-[#22c55e] via-[#4ade80] to-[#38bdf8]"
        />

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="md:hidden bg-[#0d1117] border-t border-[#212832] px-4 py-2 flex flex-col gap-1"
            >
              {TERM_NAV.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    jumpTo(item.id);
                  }}
                  className="px-3 py-2 text-xs rounded text-slate-300 hover:bg-[#161d26] hover:text-[#4ade80]"
                >
                  ./{item.label}
                </a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main id="t-top" className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-20">
        {/* 1. //HelloWorld HERO & LIVE SHELL */}
        <section className="space-y-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_SMOOTH }}
          >
            <p className="text-xs sm:text-sm text-[#4ade80] mb-3">
              // HelloWorld — welcome to my shell
            </p>
            <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-white leading-tight">
              {PROFILE.name}
              <span className="term-cursor ml-2" aria-hidden="true" />
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
              Full-Stack Software Developer building scalable backend APIs with{' '}
              <span className="text-slate-100">Java, Spring Boot &amp; Kafka</span> and crisp web apps with{' '}
              <span className="text-slate-100">React.js, Node.js, AWS, MySQL &amp; MongoDB</span>.
            </p>
          </motion.div>

          {/* Interactive shell pane */}
          <TermPane title="zsh — prabhakar@portfolio: ~" rightMeta="UTF-8 · LF">
            <div className="p-4 sm:p-5 text-xs leading-relaxed space-y-2.5 min-h-[140px]">
              {cmdLog.map((entry, idx) => (
                <div key={`${entry.cmd}-${idx}`} className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[#4ade80]">prabhakar@dev</span>
                    <span className="text-slate-500">:~$</span>
                    <span className="text-white">{entry.cmd}</span>
                  </div>
                  <div className={`pl-4 ${entry.color} break-words`}>{entry.out}</div>
                </div>
              ))}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runCommand(cmdInput);
                }}
                className="flex items-center gap-2 pt-1"
              >
                <span className="text-[#4ade80] shrink-0">prabhakar@dev</span>
                <span className="text-slate-500 shrink-0">:~$</span>
                <input
                  type="text"
                  value={cmdInput}
                  onChange={(e) => setCmdInput(e.target.value)}
                  placeholder="type 'help' or click a chip below..."
                  aria-label="Terminal command input"
                  className="w-full bg-transparent text-white placeholder:text-slate-600 focus:outline-none"
                />
              </form>
            </div>

            <div className="px-4 py-2.5 bg-[#11161d] border-t border-[#212832] flex flex-wrap items-center gap-2 text-[11px]">
              <span className="text-slate-500">quick:</span>
              {QUICK_CMDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="rounded border border-[#30363d] bg-[#0d1117] px-2 py-0.5 text-slate-300 hover:border-[#22c55e]/60 hover:text-[#4ade80] transition-colors cursor-pointer"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </TermPane>
        </section>

        {/* 2. bio.ts + profile ID */}
        <section id="t-bio" className="term-divider pt-16">
          <div className="mb-6 flex items-center gap-2 text-xs text-slate-400">
            <span className="text-[#4ade80]">$</span>
            <span className="text-slate-100">cat bio.ts</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <TermPane title="bio.ts" rightMeta="TypeScript" className="lg:col-span-8">
              <div className="p-5 sm:p-6 text-xs sm:text-[0.82rem] leading-7 overflow-x-auto">
                {bioLines.map((line, i) => (
                  <div key={i} className="flex gap-4">
                    <span className="w-5 shrink-0 select-none text-right text-slate-600">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="whitespace-pre">{line}</div>
                  </div>
                ))}
              </div>
            </TermPane>

            <TermPane title="id_card.png" rightMeta="online" className="lg:col-span-4 flex flex-col">
              <div className="p-6 flex flex-col items-center justify-center text-center flex-1 gap-4">
                <div className="h-32 w-32 rounded-lg p-[2px] bg-[#22c55e]/55">
                  <img
                    src={PROFILE.avatar}
                    alt={PROFILE.name}
                    loading="lazy"
                    className="h-full w-full rounded-[6px] object-cover object-top scale-[1.05]"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{PROFILE.name}</p>
                  <p className="text-[11px] text-[#4ade80] mt-1 flex items-center justify-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#4ade80]" />
                    Open for opportunities
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">{PROFILE.location}</p>
                </div>
              </div>
            </TermPane>
          </div>
        </section>

        {/* 3. import { tools } from './stack' + proficiency.json */}
        <section id="t-stack" className="term-divider pt-16 space-y-6">
          <div className="text-xs sm:text-sm">
            <span className="text-violet-400">import</span>{' '}
            <span className="text-slate-200">{'{ tools }'}</span>{' '}
            <span className="text-violet-400">from</span>{' '}
            <span className="text-amber-300">&apos;./stack&apos;</span>
          </div>

          <TermPane title="stack.ts" rightMeta="13 modules">
            <div className="divide-y divide-[#212832]">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className="p-5 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-5 items-center"
                >
                  <div className="md:col-span-4 text-xs text-sky-300">
                    <span className="text-slate-600">// </span>
                    {group.title}
                  </div>
                  <div className="md:col-span-8 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-2 rounded border border-[#212832] bg-[#11161d] px-3 py-1.5 text-xs text-slate-200 hover:border-[#22c55e]/60 hover:text-white transition-colors"
                      >
                        <SkillIcon
                          iconKey={skill.iconKey}
                          className="w-3.5 h-3.5 shrink-0"
                          style={{ color: skill.color }}
                        />
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </TermPane>

          {/* ASCII proficiency readout */}
          <TermPane title="proficiency.json" rightMeta="self-assessed">
            <div className="p-5 sm:p-6 space-y-3 text-xs">
              {PROFICIENCY.map((p) => (
                <div
                  key={p.stack}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
                >
                  <span className="text-slate-300">{p.stack}</span>
                  <AsciiBar percent={p.percentage} />
                </div>
              ))}
            </div>
          </TermPane>
        </section>

        {/* 4. ls -la ~/projects */}
        <section id="t-projects" className="term-divider pt-16">
          <div className="mb-6 flex items-center gap-2 text-xs text-slate-400">
            <span className="text-[#4ade80]">$</span>
            <span className="text-slate-100">ls -la ~/projects</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PROJECTS.map((project, idx) => (
              <TermPane
                key={project.id}
                title={`~/projects/${project.id}`}
                rightMeta={project.category.toLowerCase()}
                delay={(idx % 2) * 0.08}
                className="flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title}`}
                  className="block w-full aspect-[16/10] overflow-hidden border-b border-[#212832] bg-[#0a0e12] cursor-pointer group"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </button>

                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-base font-bold text-white">{project.title}</h3>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed flex-1">
                    {project.summary}
                  </p>
                  <p className="mt-3 text-[11px] text-sky-300">
                    {project.tech.map((t) => `#${t.toLowerCase().replace(/[^a-z0-9]/g, '')}`).join(' ')}
                  </p>
                  <div className="mt-4 pt-3 border-t border-[#212832] flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-4">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="term-link inline-flex items-center gap-1"
                      >
                        open --live
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-slate-300 hover:text-white"
                      >
                        <FaGithub className="w-3.5 h-3.5" />
                        src
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-slate-500 hover:text-amber-300 cursor-pointer"
                    >
                      cat README.md
                    </button>
                  </div>
                </div>
              </TermPane>
            ))}
          </div>
        </section>

        {/* 5. education.log & experience.log */}
        <section id="t-logs" className="term-divider pt-16 space-y-6">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="text-[#4ade80]">$</span>
            <span className="text-slate-100">cat education.log experience.log</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <TermPane title="education.log" rightMeta="2 entries">
              <div className="divide-y divide-[#212832]">
                {EDUCATION.map((edu) => (
                  <div key={edu.id} className="p-5 flex items-start gap-4">
                    <div className="h-14 w-14 shrink-0 rounded bg-white p-1 border border-[#30363d]">
                      <img
                        src={edu.logo}
                        alt={`${edu.institution} logo`}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] text-[#4ade80] uppercase">
                        [{edu.duration}]
                      </p>
                      <h3 className="text-sm font-bold text-white mt-0.5">
                        {edu.institution}
                      </h3>
                      <p className="text-xs text-sky-300">{edu.degree}</p>
                      <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
                        {edu.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </TermPane>

            <TermPane title="experience.log" rightMeta="2 entries">
              <div className="divide-y divide-[#212832]">
                {EXPERIENCE.map((exp) => (
                  <div key={exp.id} className="p-5">
                    <p className="text-[10px] text-amber-300 uppercase">[{exp.date}]</p>
                    <h3 className="text-sm font-bold text-white mt-0.5">
                      {exp.role} <span className="text-slate-400">@</span>{' '}
                      <span className="text-[#4ade80]">{exp.company}</span>
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </TermPane>
          </div>
        </section>

        {/* 6. ping prabhakar */}
        <section id="t-contact" className="term-divider pt-16">
          <TermPane title="contact.sh" rightMeta="exit 0">
            <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2.5 text-xs sm:text-sm">
                <p className="text-slate-400">
                  <span className="text-[#4ade80]">$</span> ping prabhakar
                </p>
                <p className="text-lg sm:text-2xl font-bold text-white">
                  Let&apos;s connect &amp; build something solid.
                </p>
                <p className="text-xs text-slate-400">
                  reply: <span className="text-amber-300">{PROFILE.email}</span>
                </p>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="mt-1 inline-flex items-center gap-2 rounded border border-[#30363d] bg-[#11161d] px-3 py-1.5 text-[11px] text-slate-200 hover:border-[#22c55e]/60 hover:text-[#4ade80] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#4ade80]" />
                      copied to clipboard
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      copy email
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 gap-2 min-w-[260px]">
                {socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    className="flex items-center justify-between gap-3 rounded border border-[#212832] bg-[#11161d] px-3.5 py-2 text-xs text-slate-200 hover:border-[#22c55e]/60 hover:text-[#4ade80] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Icon className="w-4 h-4" />
                      <span>./{label}</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                ))}
              </div>
            </div>
          </TermPane>
        </section>
      </main>

      <footer className="border-t border-[#212832] py-6 text-center text-[11px] text-slate-500">
        <span>&copy; 2026 {PROFILE.name}</span>
        <span className="mx-2 text-slate-700">|</span>
        <span className="text-[#4ade80]">process finished with exit code 0</span>
      </footer>

      {/* Back to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            aria-label="Back to top"
            onClick={() => {
              if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.0 });
              else window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-6 right-6 z-40 inline-flex h-10 w-10 items-center justify-center rounded border border-[#22c55e]/50 bg-[#0d1117] text-[#4ade80] shadow-xl hover:bg-[#151d26] cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* README Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="term-pane w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg"
            >
              <div className="term-pane-header sticky top-0 z-10 px-4 py-2.5 flex items-center justify-between text-xs text-slate-300">
                <span>~/projects/{selectedProject.id}/README.md</span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="aspect-[16/9] border-b border-[#212832] bg-[#0a0e12]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6 space-y-4 text-xs">
                <h3 className="text-lg font-bold text-white"># {selectedProject.title}</h3>
                <p className="text-slate-300 leading-relaxed">{selectedProject.summary}</p>
                <ul className="space-y-1.5 text-slate-300">
                  {selectedProject.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="text-[#4ade80]">+</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4 border-t border-[#212832] flex flex-wrap gap-3">
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded bg-[#22c55e] px-4 py-2 font-bold text-[#0a0e12] hover:bg-[#4ade80] transition-colors inline-flex items-center gap-1"
                  >
                    open --live
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded border border-[#30363d] bg-[#11161d] px-4 py-2 text-slate-200 hover:border-[#22c55e]/60 inline-flex items-center gap-1.5"
                  >
                    <FaGithub className="w-3.5 h-3.5" />
                    git repo
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
