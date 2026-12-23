import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus } from 'lucide-react';

interface CalendarEventConfig {
  id: 'ceremony' | 'reception';
  title: string;
  subtitle: string;
  googleUrl: string;
  outlookUrl: string;
  icsFilename: string;
  icsContent: string;
}

const EVENTS: CalendarEventConfig[] = [
  {
    id: 'ceremony',
    title: 'Wedding Ceremony — 21 January 2027',
    subtitle: 'Borigon Baptist Church',
    googleUrl:
      'https://calendar.google.com/calendar/render?' +
      new URLSearchParams({
        action: 'TEMPLATE',
        text: 'Wedding Ceremony: Sumer & Lynda Varte',
        dates: '20270121/20270122',
        details:
          'We request the pleasure of your gracious presence and blessing at the wedding ceremony of Sumer & Lynda Varte.',
        location: 'Borigon Baptist Church',
      }).toString(),
    outlookUrl:
      'https://outlook.live.com/calendar/0/deeplink/compose?' +
      new URLSearchParams({
        subject: 'Wedding Ceremony: Sumer & Lynda Varte',
        startdt: '2027-01-21',
        enddt: '2027-01-22',
        allday: 'true',
        body: 'We request the pleasure of your gracious presence and blessing at the wedding ceremony of Sumer & Lynda Varte.',
        location: 'Borigon Baptist Church',
      }).toString(),
    icsFilename: 'Sumer-Lynda-Wedding-Ceremony-21Jan2027.ics',
    icsContent: [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Sumer & Lynda Varte//Wedding Ceremony//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      'UID:sumer-lynda-ceremony-20270121@wedding',
      'DTSTAMP:20261223T160000Z',
      'DTSTART;VALUE=DATE:20270121',
      'DTEND;VALUE=DATE:20270122',
      'SUMMARY:Wedding Ceremony: Sumer & Lynda Varte',
      'DESCRIPTION:We request the pleasure of your gracious presence and blessing at the wedding ceremony.',
      'LOCATION:Borigon Baptist Church',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n'),
  },
  {
    id: 'reception',
    title: 'Wedding Reception — 21 January 2027',
    subtitle: '11:00 AM – 5:00 PM • Residence, Duwamakha',
    googleUrl:
      'https://calendar.google.com/calendar/render?' +
      new URLSearchParams({
        action: 'TEMPLATE',
        text: 'Wedding Reception: Sumer & Lynda Varte',
        dates: '20270121T053000Z/20270121T113000Z', // 11:00 AM – 5:00 PM IST
        details: 'Wedding Reception for Sumer & Lynda Varte (11:00 AM – 5:00 PM).',
        location: 'Residence, Duwamakha',
      }).toString(),
    outlookUrl:
      'https://outlook.live.com/calendar/0/deeplink/compose?' +
      new URLSearchParams({
        subject: 'Wedding Reception: Sumer & Lynda Varte',
        startdt: '2027-01-21T11:00:00+05:30',
        enddt: '2027-01-21T17:00:00+05:30',
        body: 'Wedding Reception for Sumer & Lynda Varte (11:00 AM – 5:00 PM).',
        location: 'Residence, Duwamakha',
      }).toString(),
    icsFilename: 'Sumer-Lynda-Wedding-Reception-21Jan2027.ics',
    icsContent: [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Sumer & Lynda Varte//Wedding Reception//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      'UID:sumer-lynda-reception-20270121@wedding',
      'DTSTAMP:20261223T160000Z',
      'DTSTART:20270121T053000Z',
      'DTEND:20270121T113000Z',
      'SUMMARY:Wedding Reception: Sumer & Lynda Varte',
      'DESCRIPTION:Wedding Reception (11:00 AM – 5:00 PM).',
      'LOCATION:Residence, Duwamakha',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n'),
  },
];

export const CalendarSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'ceremony' | 'reception'>('ceremony');
  const activeEvent = EVENTS.find((e) => e.id === activeTab) ?? EVENTS[0];

  const handleDownloadIcs = (ev: CalendarEventConfig) => {
    const blob = new Blob([ev.icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = ev.icsFilename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section className="px-4 py-6 sm:px-5">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-3xl border border-[#C5A059]/40 bg-[#FFFFFF] p-6 text-center shadow-[0_14px_40px_rgba(20,33,61,0.06)]"
      >
        <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A059]/40 bg-[#F8F4EC]">
          <CalendarPlus className="h-4.5 w-4.5 text-[#14213D]" />
        </div>
        <p className="text-[10.5px] font-semibold tracking-[0.24em] text-[#C5A059] uppercase">
          Save The Date
        </p>
        <h2 className="mt-1 font-serif text-[26px] font-medium text-[#14213D]">
          Add to Calendar
        </h2>

        {/* Ceremony vs Reception Switcher */}
        <div className="mt-5 grid grid-cols-2 gap-2 rounded-full border border-[#C5A059]/30 bg-[#F8F4EC] p-1">
          <button
            type="button"
            onClick={() => setActiveTab('ceremony')}
            className={`rounded-full py-2 text-[11.5px] font-semibold tracking-wide transition-all ${
              activeTab === 'ceremony'
                ? 'bg-[#14213D] text-[#FFFDF9] shadow-sm'
                : 'text-[#14213D]/70 hover:text-[#14213D]'
            }`}
          >
            Ceremony (21 Jan)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('reception')}
            className={`rounded-full py-2 text-[11.5px] font-semibold tracking-wide transition-all ${
              activeTab === 'reception'
                ? 'bg-[#14213D] text-[#FFFDF9] shadow-sm'
                : 'text-[#14213D]/70 hover:text-[#14213D]'
            }`}
          >
            Reception (21 Jan)
          </button>
        </div>

        <div className="mt-4 rounded-2xl bg-[#FFFDF9] px-4 py-3 text-center">
          <p className="text-[13px] font-semibold text-[#14213D]">{activeEvent.title}</p>
          <p className="mt-0.5 text-[12px] text-[#14213D]/70">{activeEvent.subtitle}</p>
        </div>

        <div className="mt-4 space-y-2.5">
          <a
            href={activeEvent.googleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center rounded-full bg-[#C5A059] px-5 py-3 text-[12px] font-semibold tracking-[0.14em] text-white uppercase shadow-[0_8px_20px_rgba(197,160,89,0.3)] transition-transform active:scale-[0.98]"
          >
            Google Calendar
          </a>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => handleDownloadIcs(activeEvent)}
              className="rounded-full border border-[#14213D]/25 bg-[#FFFDF9] px-4 py-2.5 text-[11.5px] font-semibold tracking-[0.1em] text-[#14213D] uppercase transition-colors hover:border-[#14213D]"
            >
              Apple Calendar
            </button>
            <a
              href={activeEvent.outlookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center rounded-full border border-[#14213D]/25 bg-[#FFFDF9] px-4 py-2.5 text-[11.5px] font-semibold tracking-[0.1em] text-[#14213D] uppercase transition-colors hover:border-[#14213D]"
            >
              Outlook
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
