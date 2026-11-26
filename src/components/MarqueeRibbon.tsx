import React from 'react';
import { motion } from 'motion/react';

const ITEMS = [
  'Selected Works',
  'Machine Learning Systems',
  'Full-Stack Products',
  'Cost-Aware Evaluation',
  'Real-Time Collaboration',
  'Algorithmic Problem Solving',
];

export const MarqueeRibbon: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-white/[0.06] bg-white/[0.015] py-3.5 select-none no-print"
    >
      <motion.div
        className="flex w-max items-center gap-8 text-xs font-medium tracking-[0.14em] text-slate-400 uppercase"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration: 32,
        }}
      >
        {[...ITEMS, ...ITEMS].map((item, idx) => (
          <React.Fragment key={`${item}-${idx}`}>
            <span className="whitespace-nowrap">{item}</span>
            <span className="text-teal-300/60">·</span>
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
};
