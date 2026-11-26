import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { CodingProfile, SkillDomain } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

interface SkillsSectionProps {
  skillDomains: SkillDomain[];
  codingProfiles: CodingProfile[];
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({
  skillDomains,
  codingProfiles,
}) => {
  return (
    <section id="skills" className="border-t border-white/[0.06] py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs font-medium tracking-[0.16em] text-teal-300 uppercase">
            Toolbox
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
            Skills &amp; domains
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {skillDomains.map((domain, index) => (
            <SpotlightCard key={domain.id} delay={index * 0.08} className="p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  {domain.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {domain.description}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-2">
                  {domain.skills.map((skill) => (
                    <div
                      key={skill}
                      className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white/[0.15]"
                    >
                      <span className="block truncate">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          ))}

          {/* Coding Profiles Card */}
          <SpotlightCard delay={0.16} className="p-6 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-xl font-bold text-white">Coding profiles</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                Verify problem solving, open-source contributions, and engineering history.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {codingProfiles.map((profile) => (
                  <motion.a
                    key={profile.id}
                    href={profile.url}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="group/link flex items-center justify-between rounded-xl border border-white/[0.1] bg-white/[0.025] px-3.5 py-2.5 transition-colors hover:border-teal-300/50 hover:bg-teal-300/[0.06]"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white truncate">
                        {profile.label}
                      </p>
                      <p className="text-[11px] text-slate-400 truncate">{profile.handle}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-teal-300 shrink-0" />
                  </motion.a>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
