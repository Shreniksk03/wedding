import React from 'react';
import { motion } from 'framer-motion';
import { CrossEmblem, FloralDivider, NavyFloralCorner } from './FloralMotifs';

export const FinaleSection: React.FC = () => {
  return (
    <section className="px-4 pt-6 pb-14 sm:px-5">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl border border-[#C5A059]/45 bg-gradient-to-b from-[#FFFDF9] to-[#F8F4EC] px-6 py-12 text-center shadow-[0_16px_44px_rgba(20,33,61,0.06)]"
      >
        <NavyFloralCorner className="absolute top-0 left-0 h-24 w-24 opacity-80" />
        <NavyFloralCorner className="absolute right-0 bottom-0 h-24 w-24 opacity-80" flip />

        <CrossEmblem />

        <p className="mx-auto mt-6 max-w-[330px] font-serif text-[20px] leading-[1.55] italic text-[#14213D]/85">
          &ldquo;Your presence and blessings will make our special day even more meaningful.&rdquo;
        </p>

        <FloralDivider className="my-6" />

        <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C5A059] uppercase">
          WITH LOVE &amp; GRATITUDE
        </p>

        <h2 className="mt-2 font-serif text-[24px] font-semibold tracking-[0.06em] text-[#14213D]">
          SUMER ❤️ LYNDA VARTE
        </h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mt-4 font-[family-name:var(--font-script)] text-[28px] text-[#C5A059]"
        >
          &ldquo;May God bless our journey together.&rdquo;
        </motion.p>
      </motion.div>
    </section>
  );
};
