import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { PROJECTS } from '../data/portfolioData';
import { EASE_SMOOTH } from './MotionPrimitives';

const PROJECT_FILTERS = ['All', 'Full-Stack', 'Frontend'];

export function ProjectsSection() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.__lenis?.start();
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="df-divider py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, ease: EASE_SMOOTH }}
          >
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-50">
              Projects showcase
            </h2>
            <p className="mt-3 text-sm sm:text-base uppercase tracking-[0.06em] text-[#a39598]">
              Some apps and projects that I have built
            </p>
          </motion.div>

          {/* Clean filter tabs */}
          <div className="flex items-center gap-2">
            {PROJECT_FILTERS.map((item) => {
              const isActive = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`relative px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer ${isActive
                    ? 'text-white'
                    : 'text-[#a39598] hover:text-white border border-white/10 bg-[#190a0d]'
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-[#e50914]"
                    />
                  )}
                  <span className="relative z-10">{item}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Classic developerFolio centered project cards */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{
                  duration: 0.62,
                  delay: Math.min((index % 2) * 0.1, 0.18),
                  ease: EASE_SMOOTH,
                }}
                className="df-card group rounded-2xl overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Preview ${project.title}`}
                  className="block w-full aspect-[16/10] overflow-hidden bg-[#0d1f3c]/40 border-b border-white/8 cursor-pointer"
                >
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </button>

                <div className="p-6 text-center flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-slate-50">{project.title}</h3>
                  <p
                    className="mt-2.5 text-sm text-[#d4d0d2]/90 leading-relaxed flex-1"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[#0d1f3c]/75 border border-blue-500/25 px-2.5 py-0.5 font-mono text-[11px] text-blue-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Classic developerFolio footer link pills */}
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#e50914] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#ff2430] transition-colors"
                    >
                      Visit Site
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#0d1f3c] border border-blue-500/35 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-100 hover:bg-[#173466] transition-colors"
                    >
                      <FaGithub className="w-3.5 h-3.5" />
                      GitHub
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Quick preview modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="df-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.25, ease: EASE_SMOOTH }}
              onClick={(e) => e.stopPropagation()}
              className="df-card relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border-[#e50914]/35 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close preview"
                className="sticky top-3 float-right mr-3 mt-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#110608]/90 border border-white/15 text-slate-200 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-[16/9] w-full overflow-hidden bg-[#0d1f3c]/30 border-b border-white/10">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="p-6 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#ff4d5a]">
                  {selectedProject.category}
                </p>
                <h3
                  id="df-modal-title"
                  className="mt-1 text-2xl font-bold text-slate-50"
                >
                  {selectedProject.title}
                </h3>
                <p
                  className="mt-3 text-sm sm:text-base text-[#d4d0d2] leading-relaxed"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {selectedProject.summary}
                </p>

                <ul className="mt-5 space-y-2">
                  {selectedProject.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-[#d4d0d2]"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#e50914] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-3">
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="df-btn-primary inline-flex items-center gap-1.5 rounded-md px-5 py-2.5 text-xs"
                  >
                    Visit Site
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="df-btn-secondary inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-xs"
                  >
                    <FaGithub className="w-4 h-4" />
                    GitHub Repository
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
