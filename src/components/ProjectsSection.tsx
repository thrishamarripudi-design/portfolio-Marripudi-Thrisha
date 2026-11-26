import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects }) => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const domains = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.domain).filter(Boolean)));
    return ['All', ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((p) => p.domain === activeFilter);
  }, [projects, activeFilter]);

  return (
    <section id="work" className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-teal-300 uppercase">
              Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white md:text-4xl text-balance">
              Projects, in your own domains.
            </h2>
          </div>

          {/* Domain Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex w-fit items-center gap-1 rounded-xl border border-white/[0.08] bg-[#10131D] p-1"
          >
            {domains.map((domain) => {
              const active = activeFilter === domain;
              return (
                <button
                  key={domain}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(domain)}
                  className={`relative rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterActive"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-teal-300"
                    />
                  )}
                  <span className="relative z-10">{domain}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Project Cards Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <SpotlightCard
                  interactive
                  onClick={() => setSelectedProject(project)}
                  className="flex h-full flex-col justify-between p-6"
                >
                  <div>
                    <div className="mb-5 aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-slate-900 via-[#121626] to-slate-950">
                      {project.previewImage ? (
                        <img
                          src={project.previewImage}
                          alt={`${project.title} preview`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center p-4 text-center">
                          <span className="font-display text-lg font-semibold tracking-tight text-slate-400">
                            {project.title}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-400">
                      <span>{project.domain}</span>
                      <span className="font-mono tabular-nums text-slate-500">{project.year}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-white group-hover:text-teal-200 transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/[0.06] pt-4">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-slate-400">
                      {project.techStack.map((tech, idx) => (
                        <React.Fragment key={`${tech}-${idx}`}>
                          <span>{tech}</span>
                          {idx < project.techStack.length - 1 && (
                            <span aria-hidden="true" className="text-slate-600">
                              ·
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 rounded-lg border border-white/[0.12] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:text-white whitespace-nowrap shrink-0"
                      >
                        GitHub
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(project);
                        }}
                        className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-teal-300 hover:bg-teal-300/10 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Case study
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0E121D] p-6 md:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-teal-300">
                    <span>{selectedProject.domain}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{selectedProject.year}</span>
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white md:text-3xl">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-lg border border-white/10 p-2 text-slate-400 hover:text-white cursor-pointer"
                  aria-label="Close project details"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {selectedProject.previewImage && (
                <div className="mt-5 aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10">
                  <img
                    src={selectedProject.previewImage}
                    alt={`${selectedProject.title} showcase`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <p className="mt-5 text-base leading-relaxed text-slate-200">
                {selectedProject.summary}
              </p>

              <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    Problem Statement
                  </h4>
                  <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-slate-300">
                    {selectedProject.problem}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    Architecture &amp; Approach
                  </h4>
                  <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-slate-300">
                    {selectedProject.architecture}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    Outcome &amp; Impact
                  </h4>
                  <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-teal-200">
                    {selectedProject.impact}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-300">
                  {selectedProject.techStack.map((tech, idx) => (
                    <React.Fragment key={tech}>
                      <span>{tech}</span>
                      {idx < selectedProject.techStack.length - 1 && (
                        <span className="text-slate-600">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-teal-300 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-teal-200"
                  >
                    View Source
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-teal-300/40 px-4 py-2 text-xs font-semibold text-teal-200 hover:bg-teal-300/10"
                    >
                      Live Demo
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
