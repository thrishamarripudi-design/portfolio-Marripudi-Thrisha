import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import type { PortfolioData } from '../data/portfolioData';

interface HeroSectionProps {
  profile: PortfolioData['profile'];
}

export const HeroSection: React.FC<HeroSectionProps> = ({ profile }) => {
  const [imgError, setImgError] = useState(false);

  // Subtle 3D parallax tilt for portrait card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), {
    stiffness: 180,
    damping: 22,
  });

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleCardPointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section id="top" className="relative overflow-hidden pt-16 pb-16 md:pt-24 md:pb-24">
      {/* Subtle architectural ambient gradient mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[460px] w-[620px] -translate-x-1/2 rounded-full bg-indigo-500/[0.08] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-0 h-[420px] w-[520px] rounded-full bg-teal-400/[0.07] blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Anchor */}
          <div className="flex flex-col justify-center lg:col-span-7">
            {profile.greeting && (
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="mb-4 text-xs font-medium tracking-[0.16em] text-teal-300 uppercase"
              >
                {profile.greeting}
              </motion.p>
            )}

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2.75rem,6vw,4.5rem)] font-extrabold leading-[1.03] tracking-tight text-balance"
            >
              <span className="block bg-gradient-to-r from-white via-indigo-200 to-sky-300 bg-clip-text text-transparent">
                {profile.firstName}
              </span>
              <span className="block bg-gradient-to-r from-slate-100 via-indigo-300 to-indigo-400 bg-clip-text text-transparent">
                {profile.lastName}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 md:text-lg"
            >
              {profile.headline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 text-xs font-medium tracking-wide text-slate-400"
            >
              {profile.location}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-400 via-sky-300 to-teal-300 px-6 py-3 text-sm font-semibold text-slate-950 transition-all duration-200 hover:shadow-[0_0_28px_rgba(94,234,212,0.28)] active:scale-[0.98] whitespace-nowrap shrink-0"
              >
                Explore my work
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#resume"
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.03] px-6 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-white/25 hover:bg-white/[0.06] hover:text-white whitespace-nowrap shrink-0"
              >
                Resume &amp; profile
              </a>
            </motion.div>
          </div>

          {/* Right Column: Interactive Portrait Card */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              style={{ rotateX, rotateY, transformPerspective: 900 }}
              onPointerMove={handleCardPointerMove}
              onPointerLeave={handleCardPointerLeave}
              className="group relative flex h-full flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#10131D] p-4 shadow-2xl shadow-black/40"
            >
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl bg-gradient-to-br from-indigo-950/80 via-slate-900 to-teal-950/60">
                {!imgError && profile.photoUrl ? (
                  <img
                    src={profile.photoUrl}
                    alt={`${profile.firstName} ${profile.lastName} portrait`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <Sparkles className="mb-3 h-8 w-8 text-teal-300/70" />
                    <span className="font-display text-2xl font-semibold text-slate-200">
                      {profile.firstName} {profile.lastName}
                    </span>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10131D]/80 via-transparent to-transparent"
                />
              </div>

              <div className="mt-4 px-1 pb-1">
                <p className="font-display text-base font-bold text-white">
                  {profile.photoCaption}
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
                  {profile.photoDisciplines.map((item, idx) => (
                    <React.Fragment key={`${item}-${idx}`}>
                      <span>{item}</span>
                      {idx < profile.photoDisciplines.length - 1 && (
                        <span aria-hidden="true" className="text-slate-600">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Full-Width Key Highlights Strip Below Hero Split */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-8 md:grid-cols-4 md:gap-6"
        >
          {profile.highlights.map((metric) => (
            <div
              key={metric.id}
              className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 transition-colors hover:border-white/[0.14]"
            >
              <span className="font-mono text-2xl font-semibold tracking-tight text-white tabular-nums">
                {metric.value}
              </span>
              <p className="mt-1 text-sm font-medium text-slate-200">{metric.label}</p>
              <p className="mt-0.5 text-xs text-slate-400">{metric.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
