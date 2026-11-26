/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { PORTFOLIO_DATA } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ResumeSection } from './components/ResumeSection';
import { ConnectSection } from './components/ConnectSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080A10] text-slate-100">
        <Navbar brandName={PORTFOLIO_DATA.profile.brandName} />

        <main>
          <HeroSection profile={PORTFOLIO_DATA.profile} />

          <MarqueeRibbon />

          <ProjectsSection projects={PORTFOLIO_DATA.projects} />

          <SkillsSection
            skillDomains={PORTFOLIO_DATA.skillDomains}
            codingProfiles={PORTFOLIO_DATA.codingProfiles}
          />

          <ResumeSection data={PORTFOLIO_DATA} />

          <ConnectSection data={PORTFOLIO_DATA} />
        </main>

        <footer className="border-t border-white/[0.06] py-10 no-print">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
            <p className="text-xs text-slate-400">
              {PORTFOLIO_DATA.profile.firstName}{' '}
              {PORTFOLIO_DATA.profile.lastName.replace('.', '')} · Software Engineering &amp; Machine Learning
            </p>
            <div className="flex items-center gap-5 text-xs text-slate-400">
              <a href="#work" className="hover:text-teal-300 transition-colors">
                Work
              </a>
              <a href="#skills" className="hover:text-teal-300 transition-colors">
                Skills
              </a>
              <a href="#resume" className="hover:text-teal-300 transition-colors">
                Resume
              </a>
              <a href="#contact" className="hover:text-teal-300 transition-colors">
                Contact
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
