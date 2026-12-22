import React from 'react';
import { motion } from 'framer-motion';

export const FamilyBlessings: React.FC = () => {
  return (
    <section className="px-5 py-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl border border-[#C5A059]/45 bg-[#FFFDF9] px-6 py-9 text-center shadow-[0_14px_40px_rgba(45,38,34,0.05)]"
      >
        {/* Subtle inner hairline frame */}
        <div className="pointer-events-none absolute inset-2.5 rounded-2xl border border-[#C5A059]/20" />

        {/* Minimal Christian Cross Emblem */}
        <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A059]/35 bg-[#F8F4EC]">
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 text-[#C5A059]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <path d="M12 3v18M7 8.5h10" />
          </svg>
        </div>

        <p className="text-[11px] font-medium tracking-[0.24em] text-[#C5A059] uppercase">
          With the Blessings Of
        </p>

        <div className="mt-6 space-y-6">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#2D2622]/55 uppercase">
              Groom&rsquo;s Family
            </p>
            <p className="mt-1.5 font-serif text-[22px] leading-snug font-medium text-[#2D2622]">
              Proyud Daimari <span className="text-[15px] font-normal italic text-[#2D2622]/70">(Father)</span>
            </p>
            <p className="mt-0.5 font-serif text-[21px] leading-snug font-medium text-[#2D2622]">
              &amp; Amio Daimari <span className="text-[15px] font-normal italic text-[#2D2622]/70">(Elder Brother)</span>
            </p>
          </div>

          <div className="mx-auto flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#C5A059]/35" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#C5A059]/60" />
            <span className="h-px w-10 bg-[#C5A059]/35" />
          </div>

          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#2D2622]/55 uppercase">
              Bride&rsquo;s Parents
            </p>
            <p className="mt-1.5 font-serif text-[22px] leading-snug font-medium text-[#2D2622]">
              L. Lawmsang &amp; Biekmawi
            </p>
          </div>
        </div>

        <p className="mx-auto mt-7 max-w-[290px] text-[13px] leading-relaxed text-[#2D2622]/75">
          Warmly invite friends and families to join in prayer, love, and fellowship as we bless their sacred union.
        </p>

        <div className="mt-6 border-t border-[#C5A059]/20 pt-5">
          <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C5A059] uppercase">
            Hebrews 13:4
          </p>
          <p className="mt-1 font-serif text-[16px] italic text-[#2D2622]/75">
            &ldquo;Marriage is honourable in all...&rdquo;
          </p>
        </div>
      </motion.div>
    </section>
  );
};
