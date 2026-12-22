import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ExternalLink, MapPin } from 'lucide-react';
import { FloralDivider, NavyFloralCorner } from './FloralMotifs';

export const CeremonySection: React.FC = () => {
  return (
    <section className="px-4 py-6 sm:px-5">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl border border-[#C5A059]/45 bg-[#FFFDF9] px-6 py-9 text-center shadow-[0_14px_40px_rgba(20,33,61,0.06)]"
      >
        <div className="pointer-events-none absolute inset-2.5 rounded-2xl border border-[#14213D]/10" />
        <NavyFloralCorner className="absolute top-0 left-0 h-24 w-24 opacity-80" />
        <NavyFloralCorner className="absolute right-0 bottom-0 h-24 w-24 opacity-80" flip />

        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#C5A059]/45 bg-[#F8F4EC]">
          <svg
            viewBox="0 0 48 48"
            className="h-8 w-8 text-[#14213D]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M24 5v8M20.5 8.5h7" stroke="#C5A059" strokeWidth="1.8" />
            <path d="M16 22l8-7 8 7" />
            <path d="M14 22v19h20V22" />
            <path d="M9 28l5-4M39 28l-5-4" />
            <path d="M21 41v-7a3 3 0 0 1 6 0v7" stroke="#C5A059" />
          </svg>
        </div>

        <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C5A059] uppercase">
          Holy Matrimony
        </p>
        <h2 className="mt-1.5 font-serif text-[27px] font-semibold tracking-[0.03em] text-[#14213D]">
          THE WEDDING CEREMONY
        </h2>
        <p className="mt-2 font-serif text-[20px] font-medium tracking-[0.04em] text-[#14213D]">
          SUMER &amp; LYNDA VARTE
        </p>

        <p className="mx-auto mt-3 max-w-[330px] text-[13.5px] leading-relaxed text-[#14213D]/80">
          We request the pleasure of your gracious presence and blessing at the wedding ceremony.
        </p>

        <FloralDivider className="my-5" />

        <div className="space-y-2.5 text-[14px] text-[#14213D]">
          <div className="flex items-center justify-center gap-2 font-medium">
            <Calendar className="h-4 w-4 shrink-0 text-[#C5A059]" />
            <span>Date: 24 January 2027</span>
          </div>
          <div className="flex items-center justify-center gap-2 font-medium">
            <MapPin className="h-4 w-4 shrink-0 text-[#C5A059]" />
            <span>Venue: Borigon Baptist Church</span>
          </div>
        </div>

        <a
          href="https://www.google.com/maps/search/?api=1&query=Borigon+Baptist+Church"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#14213D] px-6 py-3 text-[12px] font-semibold tracking-[0.14em] text-[#FFFDF9] uppercase shadow-[0_8px_22px_rgba(20,33,61,0.22)] transition-transform hover:bg-[#1D2D4E] active:scale-[0.98]"
        >
          <span>Get Directions</span>
          <ExternalLink className="h-3.5 w-3.5 text-[#C5A059]" />
        </a>
      </motion.div>
    </section>
  );
};
