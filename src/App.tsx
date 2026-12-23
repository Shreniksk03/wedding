import { useCallback, useState } from 'react';
import { MusicPlayer } from './components/MusicPlayer';
import { RingHero } from './components/RingHero';
import { ChristianBlessing } from './components/ChristianBlessing';
import { CoupleReveal } from './components/CoupleReveal';
import { ScratchHeart } from './components/ScratchHeart';
import { OurJourney } from './components/OurJourney';
import { CeremonySection } from './components/CeremonySection';
import { ReceptionSection } from './components/ReceptionSection';
import { CountdownSection } from './components/CountdownSection';
import { CalendarSection } from './components/CalendarSection';
import { FinaleSection } from './components/FinaleSection';

export function App() {
  const [isRingLocked, setIsRingLocked] = useState(false);

  const handleRingLocked = useCallback(() => {
    setIsRingLocked(true);
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#EFEAE0] md:py-6">
      {/* Luxury 430px centered mobile frame on desktop */}
      <main className="relative mx-auto min-h-screen w-full max-w-[430px] overflow-x-clip bg-[#FFFDF9] shadow-[0_24px_80px_rgba(20,33,61,0.14)] md:rounded-[2.5rem] md:border md:border-[#C5A059]/30">
        <MusicPlayer />

        {/* 2. Opening: The Engagement Ring Experience (GSAP ScrollTrigger + Persistent Lock) */}
        <RingHero isRingLocked={isRingLocked} onRingLocked={handleRingLocked} />

        {/* 3. Christian Blessing Section (Hebrews 13:4) */}
        <ChristianBlessing />

        {/* 4. Bride & Groom Reveal */}
        <CoupleReveal isRingLocked={isRingLocked} />

        {/* 5. Scratch to Reveal the Wedding Date (21 JANUARY 2027) */}
        <ScratchHeart />

        {/* 6. Our Beautiful Journey */}
        <OurJourney />

        {/* 7. Wedding Ceremony Details (21 January 2027 — Borigon Baptist Church) */}
        <CeremonySection />

        {/* 8. Reception Details (21 January 2027 — 11:00 AM - 5:00 PM — Residence, Duwamakha) */}
        <ReceptionSection />

        {/* 9. Live Wedding Countdown (21 January 2027) */}
        <CountdownSection />

        {/* 10. Add to Calendar (Ceremony & Reception separately) */}
        <CalendarSection />

        {/* 11. Final Section */}
        <FinaleSection />
      </main>
    </div>
  );
}

export default App;
