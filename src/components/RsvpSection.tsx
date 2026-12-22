import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone, Heart } from 'lucide-react';

type AttendanceStatus = 'Joyfully Attending' | 'Sending Prayers';

const CONTACTS = [
  { label: '8486753856', phone: '+918486753856', wa: '918486753856' },
  { label: '8471857619', phone: '+918471857619', wa: '918471857619' },
] as const;

export const RsvpSection: React.FC = () => {
  const [guestName, setGuestName] = useState('');
  const [attendance, setAttendance] = useState<AttendanceStatus>('Joyfully Attending');
  const [blessing, setBlessing] = useState('');
  const [selectedWa, setSelectedWa] = useState<string>(CONTACTS[0].wa);

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = guestName.trim() || 'A Well-Wisher';
    const cleanWish = blessing.trim();
    const lines = [
      `Warm Wedding Blessings for Sumer & Lynda Varte!`,
      `Name: ${cleanName}`,
      `RSVP: ${attendance}`,
    ];
    if (cleanWish) {
      lines.push(`Blessing: "${cleanWish}"`);
    }
    const url = `https://wa.me/${selectedWa}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="px-5 py-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-3xl border border-[#C5A059]/35 bg-[#FFFFFF] p-6 shadow-[0_14px_40px_rgba(45,38,34,0.06)]"
      >
        <div className="text-center">
          <div className="mx-auto mb-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#F3DCD9]/50">
            <Heart className="h-4 w-4 text-[#C5A059]" />
          </div>
          <p className="text-[11px] font-medium tracking-[0.24em] text-[#C5A059] uppercase">
            RSVP &amp; Wishes
          </p>
          <h2 className="mt-1 font-serif text-[28px] font-medium text-[#2D2622]">
            Send a Blessing
          </h2>
          <p className="mt-1 text-[12.5px] text-[#2D2622]/65">
            Share your presence or prayers for our new beginning
          </p>
        </div>

        <form onSubmit={handleSendWhatsApp} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="guest-name"
              className="block text-[11px] font-semibold tracking-[0.14em] text-[#2D2622]/70 uppercase"
            >
              Your Name
            </label>
            <input
              id="guest-name"
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Enter your full name"
              className="mt-1.5 w-full rounded-xl border border-[#C5A059]/35 bg-[#FFFDF9] px-4 py-3 text-[13.5px] text-[#2D2622] placeholder-[#2D2622]/35 outline-none transition-colors focus:border-[#C5A059]"
            />
          </div>

          <div>
            <span className="block text-[11px] font-semibold tracking-[0.14em] text-[#2D2622]/70 uppercase">
              Attendance
            </span>
            <div className="mt-1.5 grid grid-cols-2 gap-2.5">
              {(['Joyfully Attending', 'Sending Prayers'] as const).map((option) => {
                const active = attendance === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setAttendance(option)}
                    className={`rounded-full border px-3 py-2.5 text-[12px] font-medium transition-all ${
                      active
                        ? 'border-[#C5A059] bg-[#C5A059] text-white shadow-[0_4px_14px_rgba(197,160,89,0.28)]'
                        : 'border-[#C5A059]/35 bg-[#FFFDF9] text-[#2D2622]/75 hover:border-[#C5A059]/70'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="guest-blessing"
              className="block text-[11px] font-semibold tracking-[0.14em] text-[#2D2622]/70 uppercase"
            >
              Short Blessing / Wish
            </label>
            <textarea
              id="guest-blessing"
              rows={3}
              value={blessing}
              onChange={(e) => setBlessing(e.target.value)}
              placeholder="Write a warm prayer or message for Sumer & Lynda..."
              className="mt-1.5 w-full resize-none rounded-xl border border-[#C5A059]/35 bg-[#FFFDF9] px-4 py-3 text-[13.5px] text-[#2D2622] placeholder-[#2D2622]/35 outline-none transition-colors focus:border-[#C5A059]"
            />
          </div>

          {/* WhatsApp recipient selector */}
          <div className="flex items-center justify-between rounded-xl bg-[#F8F4EC] px-3.5 py-2 text-[11.5px]">
            <span className="text-[#2D2622]/70">Send to:</span>
            <div className="flex items-center gap-1.5">
              {CONTACTS.map((c) => (
                <button
                  key={c.wa}
                  type="button"
                  onClick={() => setSelectedWa(c.wa)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    selectedWa === c.wa
                      ? 'bg-[#2D2622] text-[#FFFDF9]'
                      : 'bg-white text-[#2D2622]/75 hover:bg-[#FFFDF9]'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C5A059] px-6 py-3.5 text-[13px] font-semibold tracking-[0.1em] text-white uppercase shadow-[0_8px_22px_rgba(197,160,89,0.34)] transition-transform active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Send via WhatsApp</span>
          </button>
        </form>

        {/* Direct One-Tap Call Buttons */}
        <div className="mt-6 border-t border-[#C5A059]/20 pt-5 text-center">
          <p className="text-[10.5px] font-semibold tracking-[0.16em] text-[#2D2622]/60 uppercase">
            Proyud Daimari / Amio Daimari
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {CONTACTS.map((c) => (
              <a
                key={c.phone}
                href={`tel:${c.phone}`}
                className="flex items-center justify-center gap-1.5 rounded-full border border-[#C5A059]/45 bg-[#FFFDF9] px-3 py-2.5 text-[12.5px] font-medium text-[#2D2622] transition-colors hover:border-[#C5A059] hover:bg-[#F8F4EC]"
              >
                <Phone className="h-3.5 w-3.5 text-[#C5A059]" />
                <span>{c.label}</span>
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
