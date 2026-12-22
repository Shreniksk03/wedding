import React from 'react';
import { motion } from 'framer-motion';
import { CrossEmblem, FloralDivider, NavyFloralCorner } from './FloralMotifs';

export const ChristianBlessing: React.FC = () => {
  return (
    <section className="px-4 py-6 sm:px-5">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl border border-[#C5A059]/40 bg-[#FFFDF9] px-6 py-10 text-center shadow-[0_14px_40px_rgba(20,33,61,0.06)]"
      >
        <NavyFloralCorner className="absolute top-0 left-0 h-24 w-24 opacity-80" />
        <NavyFloralCorner className="absolute right-0 bottom-0 h-24 w-24 opacity-80" flip />

        <CrossEmblem />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="mt-5 text-[11px] font-semibold tracking-[0.22em] text-[#C5A059] uppercase"
        >
          Scripture Blessing
        </motion.p>

        <motion.blockquote
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, delay: 0.2 }}
          className="relative z-10 mx-auto mt-4 max-w-[340px] font-serif text-[21px] leading-[1.55] italic text-[#14213D]"
        >
          &ldquo;Marriage is honourable in all, and the bed undefiled: but whoremongers and adulterers God will judge.&rdquo;
        </motion.blockquote>

        <FloralDivider className="my-5" />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-[12px] font-semibold tracking-[0.2em] text-[#14213D]/80 uppercase"
        >
          — Hebrews 13:4
        </motion.p>
      </motion.div>
    </section>
  );
};
