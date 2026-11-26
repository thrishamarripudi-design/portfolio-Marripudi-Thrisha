import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, FileText, Printer, X } from 'lucide-react';
import type { PortfolioData } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

interface ResumeSectionProps {
  data: PortfolioData;
}

export const ResumeSection: React.FC<ResumeSectionProps> = ({ data }) => {
  const { resume, profile, projects, skillDomains } = data;
  const [showResumeModal, setShowResumeModal] = useState(false);

  return (
    <section id="resume" className="border-t border-white/[0.06] py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs font-medium tracking-[0.16em] text-teal-300 uppercase">
            A Quick Snapshot
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
            Resume &amp; profile
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* About Me Card */}
          <SpotlightCard delay={0.05} className="p-7 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-xl font-bold text-white">About me</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 md:text-base">
                {resume.aboutMe}
              </p>

              <dl className="mt-5 space-y-2 text-sm">
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold text-white">Education:</dt>
                  <dd className="text-slate-300">{resume.education}</dd>
                </div>
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold text-white">Focus:</dt>
                  <dd className="text-slate-300">{resume.focus}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowResumeModal(true)}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-400 via-sky-300 to-teal-300 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-all hover:shadow-[0_0_24px_rgba(94,234,212,0.25)] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              >
                View / download resume
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </SpotlightCard>

          {/* Currently Exploring Card */}
          <SpotlightCard delay={0.12} className="p-7 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-xl font-bold text-white">Currently exploring</h3>

              <ul className="mt-4 space-y-3">
                {resume.currentlyExploring.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-slate-300 md:text-base"
                  >
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-teal-300 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 border-t border-white/[0.07] pt-4 flex flex-wrap items-center gap-3 text-xs font-medium text-slate-400">
              {resume.values.map((val, idx) => (
                <React.Fragment key={val}>
                  <span>{val}</span>
                  {idx < resume.values.length - 1 && (
                    <span aria-hidden="true" className="text-slate-600">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>

      {/* Built-in Resume Preview & Printable Export Modal */}
      <AnimatePresence>
        {showResumeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowResumeModal(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-white p-8 text-slate-900 shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 no-print">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <FileText className="h-4 w-4 text-indigo-600" />
                  <span>Resume Preview</span>
                </div>
                <div className="flex items-center gap-2">
                  {resume.resumeUrl && (
                    <a
                      href={resume.resumeUrl}
                      download="Marripudi_Thrisha_Resume.pdf"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                    >
                      Open Attached PDF
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    Print / Save PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowResumeModal(false)}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                    aria-label="Close resume preview"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-6 space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    {profile.firstName} {profile.lastName.replace('.', '')}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    {resume.education} · {profile.location}
                  </p>
                  <p className="mt-2 text-sm text-slate-700 leading-relaxed">{resume.aboutMe}</p>
                </div>

                <div>
                  <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                    Technical Skills
                  </h3>
                  <div className="mt-2 space-y-1.5 text-sm text-slate-800">
                    {skillDomains.map((d) => (
                      <p key={d.id}>
                        <span className="font-semibold">{d.title}:</span> {d.skills.join(', ')}
                      </p>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                    Selected Engineering Projects
                  </h3>
                  <div className="mt-3 space-y-4">
                    {projects.map((proj) => (
                      <div key={proj.id}>
                        <div className="flex items-baseline justify-between gap-2">
                          <h4 className="font-semibold text-slate-900">
                            {proj.title}{' '}
                            <span className="font-normal text-slate-500">
                              — {proj.techStack.join(' · ')}
                            </span>
                          </h4>
                          <span className="font-mono text-xs text-slate-500 tabular-nums">
                            {proj.year}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-slate-700">{proj.summary}</p>
                        <p className="mt-0.5 text-xs text-slate-600">
                          <span className="font-medium">Impact:</span> {proj.impact}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                    Focus &amp; Current Explorations
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-700">
                    {resume.focus} · Currently exploring: {resume.currentlyExploring.join(', ')}.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
