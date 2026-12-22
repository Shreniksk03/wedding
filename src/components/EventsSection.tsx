import React from 'react';
import { motion } from 'framer-motion';
import { Church, Clock, MapPin, Sparkles } from 'lucide-react';

export const EventsSection: React.FC = () => {
  return (
    <section className="px-5 py-6">
      <div className="mb-6 text-center">
        <p className="text-[11px] font-medium tracking-[0.24em] text-[#C5A059] uppercase">
          The Celebrations
        </p>
        <h2 className="mt-1.5 font-serif text-[30px] font-medium text-[#2D2622]">
          Wedding Itinerary
        </h2>
      </div>

      <div className="space-y-4">
        {/* Card 1: Holy Matrimony */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-[#C5A059]/45 bg-[#FFFDF9] p-6 text-center shadow-[0_12px_32px_rgba(45,38,34,0.05)]"
        >
          <div className="pointer-events-none absolute inset-2 rounded-2xl border border-[#C5A059]/20" />
          <div className="mx-auto mb-3.5 flex h-11 w-11 items-center justify-center rounded-full border border-[#C5A059]/35 bg-[#F8F4EC]">
            <Church className="h-5 w-5 text-[#C5A059]" strokeWidth={1.6} />
          </div>
          <p className="text-[10.5px] font-semibold tracking-[0.2em] text-[#C5A059] uppercase">
            Wedding Ceremony
          </p>
          <h3 className="mt-1 font-serif text-[26px] font-medium text-[#2D2622]">
            Holy Matrimony
          </h3>
          <div className="mx-auto my-3.5 h-px w-12 bg-[#C5A059]/40" />
          <p className="text-[13.5px] font-medium text-[#2D2622]">
            Thursday, 21st January, 2027
          </p>
          <div className="mt-2.5 inline-flex items-center gap-1.5 text-[13px] text-[#2D2622]/75">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C5A059]" />
            <span>Borigaon Baptist Church</span>
          </div>
        </motion.div>

        {/* Card 2: Reception & Fellowship */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-[#C5A059]/45 bg-[#FFFDF9] p-6 text-center shadow-[0_12px_32px_rgba(45,38,34,0.05)]"
        >
          <div className="pointer-events-none absolute inset-2 rounded-2xl border border-[#C5A059]/20" />
          <div className="mx-auto mb-3.5 flex h-11 w-11 items-center justify-center rounded-full border border-[#C5A059]/35 bg-[#F8F4EC]">
            <Sparkles className="h-5 w-5 text-[#C5A059]" strokeWidth={1.6} />
          </div>
          <p className="text-[10.5px] font-semibold tracking-[0.2em] text-[#C5A059] uppercase">
            Celebrate Together
          </p>
          <h3 className="mt-1 font-serif text-[26px] font-medium text-[#2D2622]">
            Reception &amp; Fellowship
          </h3>
          <div className="mx-auto my-3.5 h-px w-12 bg-[#C5A059]/40" />
          <p className="text-[13.5px] font-medium text-[#2D2622]">
            Thursday, 21st January, 2027
          </p>
          <div className="mt-2 flex items-center justify-center gap-1.5 text-[13px] font-medium text-[#2D2622]/80">
            <Clock className="h-3.5 w-3.5 shrink-0 text-[#C5A059]" />
            <span>11:00 A.M. to 5:00 P.M.</span>
          </div>
          <div className="mt-1.5 inline-flex items-center gap-1.5 text-[13px] text-[#2D2622]/75">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C5A059]" />
            <span>Residence, Duwamakha</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
