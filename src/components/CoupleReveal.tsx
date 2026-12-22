import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FloralDivider, NavyFloralCorner } from './FloralMotifs';

interface CoupleRevealProps {
  isRingLocked: boolean;
}

export const CoupleReveal: React.FC<CoupleRevealProps> = ({ isRingLocked }) => {
  const [portraitMissing, setPortraitMissing] = useState(false);

  return (
    <section className="px-4 py-6 text-center sm:px-5">
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        animate={isRingLocked ? { opacity: 1 } : undefined}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl border border-[#C5A059]/40 bg-[#FFFFFF] px-6 py-10 shadow-[0_16px_44px_rgba(20,33,61,0.06)]"
      >
        <NavyFloralCorner className="absolute top-0 right-0 h-24 w-24 -scale-x-100 opacity-75" />
        <NavyFloralCorner className="absolute bottom-0 left-0 h-24 w-24 -scale-y-100 opacity-75" />

        <p className="font-[family-name:var(--font-script)] text-[32px] text-[#C5A059]">
          Together Forever
        </p>

        <div className="mt-2 space-y-1">
          <h2 className="font-serif text-[34px] leading-tight font-semibold tracking-[0.04em] text-[#14213D]">
            SUMER <span className="font-normal italic text-[#C5A059]">&amp;</span> LYNDA VARTE
          </h2>
        </div>

        <p className="mt-2.5 text-[13px] text-[#14213D]/75">
          Daughter of <span className="font-semibold text-[#14213D]">L. Lawmsang &amp; Biekmawi</span>
        </p>

        {/* Rounded-Arch Portrait Card (ready to swap with actual couple photos) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-7 max-w-[300px]"
        >
          <div className="relative overflow-hidden rounded-t-[155px] rounded-b-3xl border border-[#C5A059]/45 bg-[#FFFDF9] p-2.5 shadow-[0_18px_42px_rgba(20,33,61,0.09)]">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[145px] rounded-b-2xl bg-[#F8F4EC]">
              {!portraitMissing ? (
                <img
                  src="/assets/couple-portrait.png"
                  alt="Sumer and Lynda Varte together"
                  onError={() => setPortraitMissing(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  <span className="font-serif text-[28px] italic text-[#C5A059]">
                    S &amp; L
                  </span>
                  <span className="mt-2 text-[11px] tracking-[0.16em] text-[#14213D]/60 uppercase">
                    Couple Portrait Placeholder
                  </span>
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 rounded-t-[145px] rounded-b-2xl ring-1 ring-inset ring-[#14213D]/15" />
            </div>
          </div>
        </motion.div>

        <p className="mx-auto mt-7 max-w-[335px] font-serif text-[19px] leading-[1.55] italic text-[#14213D]/85">
          &ldquo;God brought two hearts together, and today they begin a beautiful journey as one.&rdquo;
        </p>

        <FloralDivider className="my-5" />

        <div className="space-y-1 text-[13px] text-[#14213D]/80">
          <p className="text-[10.5px] font-semibold tracking-[0.2em] text-[#C5A059] uppercase">
            With Best Regards
          </p>
          <p className="font-medium text-[#14213D]">
            Proyud Daimari <span className="font-normal italic text-[#14213D]/65">(Father)</span>
          </p>
          <p className="font-medium text-[#14213D]">
            Amio Daimari <span className="font-normal italic text-[#14213D]/65">(E. Brother)</span>
          </p>
        </div>
      </motion.div>
    </section>
  );
};
