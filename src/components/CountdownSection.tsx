import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// Wedding Ceremony Date: 24 January 2027 (midnight IST, no ceremony time invented)
const TARGET_CEREMONY_MS = new Date('2027-01-24T00:00:00+05:30').getTime();

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isZero: boolean;
}

function computeCountdown(): CountdownState {
  const diff = TARGET_CEREMONY_MS - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isZero: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isZero: false,
  };
}

export const CountdownSection: React.FC = () => {
  const [countdown, setCountdown] = useState<CountdownState>(computeCountdown);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(computeCountdown());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: 'DAYS', value: String(countdown.days).padStart(2, '0') },
    { label: 'HOURS', value: String(countdown.hours).padStart(2, '0') },
    { label: 'MINUTES', value: String(countdown.minutes).padStart(2, '0') },
    { label: 'SECONDS', value: String(countdown.seconds).padStart(2, '0') },
  ];

  return (
    <section className="px-5 py-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-3xl border border-[#C5A059]/45 bg-[#FFFDF9] px-5 py-8 shadow-[0_14px_38px_rgba(20,33,61,0.06)]"
      >
        <p className="text-[10.5px] font-semibold tracking-[0.26em] text-[#C5A059] uppercase">
          Counting Down To The Wedding
        </p>
        <h2 className="mt-1.5 font-serif text-[26px] font-medium text-[#14213D]">
          24 January 2027
        </h2>

        {countdown.isZero ? (
          <motion.p
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 font-serif text-[22px] italic text-[#14213D]"
          >
            Today, two hearts become one. God bless SUMER &amp; LYNDA!
          </motion.p>
        ) : (
          <div className="mt-6 grid grid-cols-4 gap-2.5">
            {units.map((u) => (
              <motion.div
                key={u.label}
                whileHover={{ y: -2 }}
                className="rounded-2xl border border-[#C5A059]/45 bg-[#FFFFFF] py-3.5 shadow-[0_6px_18px_rgba(20,33,61,0.04)]"
              >
                <div className="font-serif text-[29px] leading-none font-semibold text-[#14213D]">
                  {u.value}
                </div>
                <div className="mt-1.5 text-[9px] font-semibold tracking-[0.16em] text-[#C5A059]">
                  {u.label}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
};
