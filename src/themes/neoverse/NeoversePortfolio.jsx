import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy, Pause, Play, X } from 'lucide-react';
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
import { EASE_SMOOTH } from '../../components/MotionPrimitives';
import { NeoverseNavbar } from './NeoverseNavbar';
import './neoverse.css';

const PROJECT_FILTERS = ['All', 'Full-Stack', 'Frontend'];

const TICKER_WORDS = [
  'JAVA',
  'SPRING BOOT',
  'APACHE KAFKA',
  'REACT.JS',
  'NODE.JS',
  'EXPRESS.JS',
  'AWS CLOUD',
  'MYSQL',
  'MONGODB',
  'GIT & GITHUB',
];

export function NeoversePortfolio({ version, onVersionChange }) {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [copied, setCopied] = useState(false);
  const [marqueePaused, setMarqueePaused] = useState(false);
  const [showTop, setShowTop] = useState(false);

  const visibleProjects =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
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

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const tickerList = [...TICKER_WORDS, ...TICKER_WORDS];

  const socials = [
    { label: 'GitHub', href: PROFILE.socials.github, icon: FaGithub },
    { label: 'LinkedIn', href: PROFILE.socials.linkedin, icon: FaLinkedinIn },
    { label: 'LeetCode', href: PROFILE.socials.leetcode, icon: SiLeetcode },
    { label: 'Email', href: PROFILE.socials.email, icon: FaEnvelope },
  ];

  return (
    <div data-version="yellow" className="min-h-screen flex flex-col">
      <NeoverseNavbar version={version} onVersionChange={onVersionChange} />

      <main className="flex-1">
        {/* 1. OVERSIZED TYPOGRAPHIC YELLOW POSTER HERO */}
        <section id="yel-home" className="bg-[#ffd60a] pt-10 pb-14 sm:pt-14 sm:pb-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_SMOOTH }}
              className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#0a0a0a] pb-4 mb-8 font-mono text-xs font-bold uppercase tracking-[0.1em]"
            >
              <span>[2026 EDITION] — {PROFILE.location}</span>
              <span className="inline-flex items-center gap-2 bg-[#0a0a0a] text-[#ffd60a] px-3 py-1">
                <span className="h-2 w-2 rounded-full bg-[#4ade80]" />
                Open to Opportunities
              </span>
            </motion.div>

            {/* Massive editorial display headline */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06, ease: EASE_SMOOTH }}
            >
              <h1 className="yel-display text-[#0a0a0a] text-[clamp(3.3rem,11vw,8.6rem)]">
                PRABHAKAR{' '}
                <span className="yel-serif normal-case font-normal text-[clamp(3.6rem,11.6vw,9.2rem)] tracking-tight">
                  Ranjan
                </span>
              </h1>
              <p className="yel-display yel-stroke text-[clamp(2.3rem,7.2vw,5.8rem)] mt-1">
                FULL-STACK DEVELOPER
              </p>
            </motion.div>

            {/* Bottom editorial split: description + CTAs | portrait poster card */}
            <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16, ease: EASE_SMOOTH }}
                className="lg:col-span-7 space-y-6"
              >
                <p className="text-lg sm:text-xl font-medium text-[#0a0a0a]/90 max-w-2xl leading-relaxed">
                  Building scalable backend systems with{' '}
                  <strong className="bg-[#0a0a0a] text-[#ffd60a] px-1.5 py-0.5">
                    Java, Spring Boot &amp; Kafka
                  </strong>{' '}
                  and sharp, responsive web apps using React.js, Node.js, AWS, MySQL &amp; MongoDB.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#yel-work"
                    className="yel-btn inline-flex items-center gap-2 px-7 py-3.5 text-sm"
                  >
                    View Work
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#yel-contact"
                    className="yel-btn-outline inline-flex items-center gap-2 px-7 py-3.5 text-sm"
                  >
                    Contact Me
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {socials.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noreferrer' : undefined}
                      aria-label={label}
                      className="inline-flex h-11 w-11 items-center justify-center bg-[#0a0a0a] text-[#ffd60a] border-2 border-[#0a0a0a] hover:bg-[#fffdf5] hover:text-[#0a0a0a] transition-colors"
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.22, ease: EASE_SMOOTH }}
                className="lg:col-span-5 flex lg:justify-end"
              >
                <div className="yel-card p-3 w-full max-w-[300px]">
                  <div className="aspect-square overflow-hidden border-2 border-[#0a0a0a] bg-[#0a0a0a]">
                    <img
                      src={PROFILE.avatar}
                      alt={PROFILE.name}
                      className="w-full h-full object-cover object-top scale-[1.06]"
                    />
                  </div>
                  <div className="pt-3 flex items-center justify-between font-mono text-[11px] font-bold uppercase text-[#0a0a0a]">
                    <span>B.TECH · HIT</span>
                    <span>FULL-STACK</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2. STARK BLACK & YELLOW MARQUEE STRIP (with WCAG pause button) */}
        <div className="bg-[#0a0a0a] text-[#ffd60a] border-y-2 border-[#0a0a0a] py-3.5 px-4 flex items-center gap-4 overflow-hidden">
          <div className="flex-1 overflow-hidden">
            <div
              className="yel-marquee-track items-center gap-10"
              data-paused={marqueePaused ? 'true' : 'false'}
            >
              {tickerList.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  aria-hidden={idx >= TICKER_WORDS.length}
                  className="yel-display text-2xl sm:text-3xl tracking-wider whitespace-nowrap inline-flex items-center gap-10"
                >
                  <span>{word}</span>
                  <span className="text-[#fffdf5] text-lg">✦</span>
                </span>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMarqueePaused((p) => !p)}
            aria-label={marqueePaused ? 'Play ticker' : 'Pause ticker'}
            className="shrink-0 inline-flex items-center gap-1.5 border border-[#ffd60a]/60 px-2.5 py-1 font-mono text-[11px] uppercase text-[#ffd60a] hover:bg-[#ffd60a] hover:text-[#0a0a0a] transition-colors cursor-pointer"
          >
            {marqueePaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
            <span className="hidden sm:inline">{marqueePaused ? 'Play' : 'Pause'}</span>
          </button>
        </div>

        {/* 3. STACK INDEX (Warm Paper #FFFDF5 band) */}
        <section id="yel-stack" className="bg-[#fffdf5] text-[#0a0a0a] py-20 sm:py-24 border-b-2 border-[#0a0a0a]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: EASE_SMOOTH }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
            >
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] mb-2">
                  01 / Technical Index
                </p>
                <h2 className="yel-display text-5xl sm:text-7xl">
                  TECH{' '}
                  <span className="yel-serif normal-case font-normal text-6xl sm:text-8xl">
                    Stack
                  </span>
                </h2>
              </div>
              <p className="font-mono text-xs font-semibold uppercase max-w-xs text-[#0a0a0a]/75">
                Languages, frameworks, cloud, databases &amp; tools I ship with daily.
              </p>
            </motion.div>

            {/* Bold numbered Swiss rows */}
            <div className="border-t-2 border-[#0a0a0a] divide-y-2 divide-[#0a0a0a]">
              {SKILL_GROUPS.map((group, idx) => (
                <motion.div
                  key={group.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.14 }}
                  transition={{ duration: 0.55, delay: idx * 0.05, ease: EASE_SMOOTH }}
                  className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center hover:bg-[#ffd60a]/30 transition-colors px-3 sm:px-5 -mx-3 sm:-mx-5"
                >
                  <div className="md:col-span-4 flex items-baseline gap-4">
                    <span className="font-mono text-sm font-bold text-[#0a0a0a]/50">
                      0{idx + 1}
                    </span>
                    <h3 className="yel-display text-2xl sm:text-3xl tracking-wide">
                      {group.title}
                    </h3>
                  </div>

                  <div className="md:col-span-8 flex flex-wrap gap-3">
                    {group.items.map((skill) => (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-2.5 bg-[#0a0a0a] text-[#fffdf5] border-2 border-[#0a0a0a] px-4 py-2 font-mono text-xs sm:text-sm font-semibold shadow-[3px_3px_0_#ffd60a]"
                      >
                        <SkillIcon
                          iconKey={skill.iconKey}
                          className="w-4 h-4 shrink-0"
                          style={{ color: skill.color }}
                        />
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bold horizontal proficiency strip */}
            <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {PROFICIENCY.map((p, idx) => (
                <motion.div
                  key={p.stack}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.05, ease: EASE_SMOOTH }}
                  className="bg-[#ffd60a] border-2 border-[#0a0a0a] p-4 shadow-[4px_4px_0_#0a0a0a]"
                >
                  <div className="yel-display text-3xl">{p.percentage}%</div>
                  <div className="h-2 bg-[#0a0a0a]/15 border border-[#0a0a0a] my-2.5">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: p.percentage / 100 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: EASE_SMOOTH }}
                      style={{ transformOrigin: '0% 50%' }}
                      className="h-full bg-[#0a0a0a]"
                    />
                  </div>
                  <p className="font-mono text-[10px] font-bold uppercase leading-snug text-[#0a0a0a]/85">
                    {p.stack}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. SELECTED WORK (Vibrant Yellow #FFD60A band) */}
        <section id="yel-work" className="bg-[#ffd60a] text-[#0a0a0a] py-20 sm:py-24 border-b-2 border-[#0a0a0a]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] mb-2">
                  02 / Selected Work
                </p>
                <h2 className="yel-display text-5xl sm:text-7xl">
                  PROJECT{' '}
                  <span className="yel-serif normal-case font-normal text-6xl sm:text-8xl">
                    Showcase
                  </span>
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {PROJECT_FILTERS.map((item) => {
                  const active = filter === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setFilter(item)}
                      className={`px-4 py-2 font-mono text-xs font-bold uppercase border-2 border-[#0a0a0a] transition-colors cursor-pointer ${active
                        ? 'bg-[#0a0a0a] text-[#ffd60a] shadow-[3px_3px_0_#fffdf5]'
                        : 'bg-[#fffdf5] text-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-[#ffd60a]'
                        }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              <AnimatePresence mode="popLayout">
                {visibleProjects.map((project, idx) => (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 36 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    viewport={{ once: true, amount: 0.14 }}
                    transition={{ duration: 0.58, delay: (idx % 2) * 0.08, ease: EASE_SMOOTH }}
                    className="yel-card overflow-hidden flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Preview ${project.title}`}
                      className="relative block aspect-[16/10] w-full overflow-hidden border-b-2 border-[#0a0a0a] bg-[#0a0a0a] cursor-pointer group"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                      <span className="absolute top-3 left-3 bg-[#ffd60a] text-[#0a0a0a] border-2 border-[#0a0a0a] px-2.5 py-0.5 font-mono text-xs font-bold">
                        0{idx + 1}
                      </span>
                      <span className="absolute top-3 right-3 bg-[#0a0a0a] text-[#ffd60a] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase">
                        {project.category}
                      </span>
                    </button>

                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="yel-display text-2xl sm:text-3xl text-[#0a0a0a]">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base text-[#0a0a0a]/80 leading-relaxed flex-1">
                        {project.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="border border-[#0a0a0a] bg-[#ffd60a]/45 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#0a0a0a]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6 pt-4 border-t-2 border-[#0a0a0a] flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="bg-[#0a0a0a] text-[#ffd60a] px-4 py-2 font-mono text-xs font-bold uppercase inline-flex items-center gap-1 hover:opacity-85 transition-opacity"
                          >
                            Live
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="border-2 border-[#0a0a0a] bg-[#fffdf5] text-[#0a0a0a] px-4 py-1.5 font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5 hover:bg-[#ffd60a] transition-colors"
                          >
                            <FaGithub className="w-3.5 h-3.5" />
                            Code
                          </a>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="font-mono text-xs font-bold uppercase underline underline-offset-4 cursor-pointer"
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* 5. PROFILE: EDUCATION & EXPERIENCE (Stark Black #0A0A0A inverted band) */}
        <section id="yel-profile" className="bg-[#0a0a0a] text-[#fffdf5] py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE_SMOOTH }}
              className="mb-12"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#ffd60a] mb-2">
                03 / Profile
              </p>
              <h2 className="yel-display text-5xl sm:text-7xl text-[#ffd60a]">
                STORY &amp;{' '}
                <span className="yel-serif normal-case font-normal text-6xl sm:text-8xl text-[#fffdf5]">
                  Background
                </span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
              <motion.div
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.6, ease: EASE_SMOOTH }}
                className="lg:col-span-5 yel-card-dark p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <p className="font-mono text-xs font-bold uppercase text-[#ffd60a] mb-4">
                    About Me
                  </p>
                  <p className="text-lg sm:text-xl leading-relaxed text-[#fffdf5]">
                    {PROFILE.bio}
                  </p>
                </div>
                <div className="mt-8 pt-6 border-t border-[#ffd60a]/30 grid grid-cols-2 gap-4 font-mono">
                  <div>
                    <div className="yel-display text-4xl text-[#ffd60a]">13</div>
                    <div className="text-[11px] uppercase text-neutral-400 mt-1">Core Skills</div>
                  </div>
                  <div>
                    <div className="yel-display text-4xl text-[#ffd60a]">04</div>
                    <div className="text-[11px] uppercase text-neutral-400 mt-1">Live Projects</div>
                  </div>
                </div>
              </motion.div>

              <div className="lg:col-span-7 space-y-5">
                {EDUCATION.map((edu, idx) => (
                  <motion.div
                    key={edu.id}
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.14 }}
                    transition={{ duration: 0.58, delay: idx * 0.08, ease: EASE_SMOOTH }}
                    className="yel-card-dark p-6 flex items-start gap-5"
                  >
                    <div className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 bg-[#fffdf5] p-1.5 border-2 border-[#ffd60a]">
                      <img
                        src={edu.logo}
                        alt={`${edu.institution} logo`}
                        loading="lazy"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] font-bold uppercase text-[#ffd60a]">
                        Education · {edu.duration}
                      </span>
                      <h3 className="yel-display text-2xl mt-0.5 text-[#fffdf5]">
                        {edu.institution}
                      </h3>
                      <p className="text-sm font-semibold text-neutral-200">{edu.degree}</p>
                      <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                        {edu.description}
                      </p>
                    </div>
                  </motion.div>
                ))}

                {EXPERIENCE.map((exp, idx) => (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.14 }}
                    transition={{ duration: 0.58, delay: 0.16 + idx * 0.08, ease: EASE_SMOOTH }}
                    className="yel-card-dark p-6"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="yel-display text-2xl text-[#ffd60a]">
                        {exp.role}
                      </h3>
                      <span className="font-mono text-[11px] uppercase text-neutral-400">
                        {exp.company} · {exp.date}
                      </span>
                    </div>
                    <p className="text-sm text-neutral-300 mt-2 leading-relaxed">
                      {exp.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. POSTER CONTACT BANNER (Yellow #FFD60A) */}
        <section id="yel-contact" className="bg-[#ffd60a] text-[#0a0a0a] py-20 sm:py-26 border-t-2 border-[#0a0a0a]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] mb-3">
              04 / Reach Out
            </p>
            <h2 className="yel-display text-[clamp(3rem,9vw,7.4rem)]">
              <span className="yel-serif normal-case font-normal mr-3">Let&apos;s build</span>
              SOMETHING BOLD
            </h2>

            <div className="mt-10 flex flex-col md:flex-row md:items-center justify-between gap-8 pt-8 border-t-2 border-[#0a0a0a]">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={PROFILE.socials.email}
                  className="yel-btn inline-flex items-center gap-2 px-6 py-3.5 text-sm break-all"
                >
                  <FaEnvelope className="w-4 h-4 shrink-0" />
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="yel-btn-outline inline-flex items-center gap-2 px-5 py-3.5 text-sm cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3">
                {socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    aria-label={label}
                    className="inline-flex h-12 w-12 items-center justify-center bg-[#0a0a0a] text-[#ffd60a] border-2 border-[#0a0a0a] hover:bg-[#fffdf5] hover:text-[#0a0a0a] transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0a0a0a] text-[#ffd60a] py-6 px-5 text-center font-mono text-xs font-bold uppercase tracking-wider">
        © 2026 {PROFILE.name} — Editorial Yellow Edition
      </footer>

      {/* Back to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            aria-label="Back to top"
            onClick={() => {
              if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.05 });
              else window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 right-6 z-40 inline-flex h-12 w-12 items-center justify-center bg-[#0a0a0a] text-[#ffd60a] border-2 border-[#ffd60a] shadow-[4px_4px_0_#0a0a0a] hover:bg-[#ffd60a] hover:text-[#0a0a0a] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Editorial Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#0a0a0a]/85"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="yel-card w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="bg-[#0a0a0a] text-[#ffd60a] px-5 py-3 flex items-center justify-between font-mono text-xs font-bold uppercase">
                <span>{selectedProject.category} Project</span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="aspect-[16/9] border-b-2 border-[#0a0a0a] bg-[#0a0a0a]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6 sm:p-8 space-y-4">
                <h3 className="yel-display text-3xl text-[#0a0a0a]">
                  {selectedProject.title}
                </h3>
                <p className="text-sm sm:text-base text-[#0a0a0a]/85 leading-relaxed">
                  {selectedProject.summary}
                </p>
                <ul className="space-y-2 text-sm text-[#0a0a0a]">
                  {selectedProject.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 font-medium">
                      <span className="font-mono font-bold">→</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4 border-t-2 border-[#0a0a0a] flex flex-wrap gap-3">
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="yel-btn inline-flex items-center gap-1.5 px-5 py-2.5 text-xs"
                  >
                    Visit Site
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="yel-btn-outline inline-flex items-center gap-2 px-5 py-2.5 text-xs"
                  >
                    <FaGithub className="w-4 h-4" />
                    GitHub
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
