import React from 'react';
import { motion } from 'framer-motion';
import { FloralDivider, NavyFloralCorner } from './FloralMotifs';

const STORY_LINES = [
  'Every love story is beautiful, but ours is blessed by God.',
  'Today, two families become one, and two hearts begin a lifetime together.',
  "With God's blessings, we invite you to celebrate our new beginning.",
];

export const OurJourney: React.FC = () => {
  return (
    <section className="relative overflow-hidden px-4 py-6 sm:px-5">
      <div className="relative overflow-hidden rounded-3xl border border-[#14213D]/15 bg-gradient-to-b from-[#14213D] to-[#1D2D4E] px-6 py-11 text-center text-[#FFFDF9] shadow-[0_18px_46px_rgba(20,33,61,0.18)]">
        {[
          { left: '14%', top: '16%', delay: 0 },
          { left: '84%', top: '26%', delay: 0.7 },
          { left: '20%', top: '76%', delay: 1.2 },
          { left: '80%', top: '80%', delay: 0.4 },
        ].map((petal, idx) => (
          <motion.span
            key={idx}
            animate={{ y: [0, -10, 0], opacity: [0.25, 0.55, 0.25], rotate: [0, 20, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, delay: petal.delay, ease: 'easeInOut' }}
            style={{ left: petal.left, top: petal.top }}
            className="pointer-events-none absolute h-2.5 w-2 rounded-full bg-[#C5A059]/45"
          />
        ))}

        <NavyFloralCorner className="absolute top-0 left-0 h-24 w-24 opacity-30 brightness-200" />
        <NavyFloralCorner className="absolute right-0 bottom-0 h-24 w-24 opacity-30 brightness-200" flip />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
        >
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C5A059] uppercase">
            Our Beautiful Journey
          </p>
          <h2 className="mx-auto mt-2 max-w-[330px] font-serif text-[28px] leading-snug font-medium text-[#FFFDF9]">
            Two Hearts, One Promise, Forever Together
          </h2>
        </motion.div>

        <FloralDivider className="my-6" />

        <div className="space-y-6">
          {STORY_LINES.map((line, index) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.75, delay: index * 0.14 }}
              className="mx-auto max-w-[335px] font-serif text-[19.5px] leading-[1.55] italic text-[#FFFDF9]/90"
            >
              &ldquo;{line}&rdquo;
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
};
