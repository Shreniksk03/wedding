import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ExternalLink, MapPin } from 'lucide-react';
import { FloralDivider, NavyFloralCorner } from './FloralMotifs';

export const ReceptionSection: React.FC = () => {
  return (
    <section className="px-4 py-6 sm:px-5">
      <div className="mb-5 text-center">
        <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C5A059] uppercase">
          Fellowship &amp; Joy
        </p>
        <h2 className="mt-1 font-serif text-[27px] leading-snug font-medium text-[#14213D]">
          You&rsquo;re Invited to Celebrate With Us
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl border border-[#C5A059]/45 bg-[#FFFFFF] px-6 py-9 text-center shadow-[0_14px_40px_rgba(20,33,61,0.06)]"
      >
        <div className="pointer-events-none absolute inset-2.5 rounded-2xl border border-[#C5A059]/20" />
        <NavyFloralCorner className="absolute top-0 right-0 h-22 w-22 -scale-x-100 opacity-75" />
        <NavyFloralCorner className="absolute bottom-0 left-0 h-22 w-22 -scale-y-100 opacity-75" />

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
            <path d="M8 22L24 9l16 13" />
            <path d="M13 20v19h22V20" />
            <path d="M21 39v-9a3 3 0 0 1 6 0v9" stroke="#C5A059" />
            <path d="M17 26h2.5M28.5 26H31" stroke="#C5A059" />
          </svg>
        </div>

        <h3 className="font-serif text-[26px] font-semibold tracking-[0.04em] text-[#14213D]">
          WEDDING RECEPTION
        </h3>

        <FloralDivider className="my-4" />

        <div className="space-y-2.5 text-[14px] text-[#14213D]">
          <div className="flex items-center justify-center gap-2 font-medium">
            <Calendar className="h-4 w-4 shrink-0 text-[#C5A059]" />
            <span>Date: 21 January 2027</span>
          </div>
          <div className="flex items-center justify-center gap-2 font-medium">
            <Clock className="h-4 w-4 shrink-0 text-[#C5A059]" />
            <span>Time: 11:00 AM – 5:00 PM</span>
          </div>
          <div className="flex items-center justify-center gap-2 font-medium">
            <MapPin className="h-4 w-4 shrink-0 text-[#C5A059]" />
            <span>Venue: Residence, Duwamakha</span>
          </div>
        </div>

        <a
          href="https://www.google.com/maps/search/?api=1&query=Duwamakha"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-[#C5A059] bg-[#FFFDF9] px-6 py-3 text-[12px] font-semibold tracking-[0.14em] text-[#14213D] uppercase transition-colors hover:bg-[#F8F4EC] active:scale-[0.98]"
        >
          <span>Get Directions</span>
          <ExternalLink className="h-3.5 w-3.5 text-[#C5A059]" />
        </a>
      </motion.div>
    </section>
  );
};
