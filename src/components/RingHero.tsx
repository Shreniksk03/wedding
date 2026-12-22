import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

interface RingHeroProps {
  isRingLocked: boolean;
  onRingLocked: () => void;
}

/**
 * Flood-fills pure white outer background pixels from the edges of a studio
 * photograph to transparent, preserving all interior skin tones, shirt cuffs,
 * and diamond highlights.
 */
function useTransparentCutoutSrc(src: string, threshold = 240) {
  const [processedSrc, setProcessedSrc] = useState<string>(src);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return;

        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;

        const visited = new Uint8Array(w * h);
        const queue = new Int32Array(w * h);
        let head = 0;
        let tail = 0;

        const isNearWhite = (idx: number) => {
          const p = idx * 4;
          return data[p] > threshold && data[p + 1] > threshold && data[p + 2] > threshold;
        };

        const enqueue = (x: number, y: number) => {
          if (x < 0 || x >= w || y < 0 || y >= h) return;
          const idx = y * w + x;
          if (visited[idx] || !isNearWhite(idx)) return;
          visited[idx] = 1;
          queue[tail++] = idx;
        };

        for (let x = 0; x < w; x += 4) {
          enqueue(x, 0);
          enqueue(x, h - 1);
        }
        for (let y = 0; y < h; y += 4) {
          enqueue(0, y);
          enqueue(w - 1, y);
        }

        while (head < tail) {
          const idx = queue[head++];
          data[idx * 4 + 3] = 0;
          const x = idx % w;
          const y = (idx - x) / w;
          enqueue(x + 1, y);
          enqueue(x - 1, y);
          enqueue(x, y + 1);
          enqueue(x, y - 1);
        }

        for (let i = 0; i < w * h; i++) {
          if (visited[i]) continue;
          const x = i % w;
          const y = (i - x) / w;
          const p = i * 4;
          if (data[p] > 224 && data[p + 1] > 224 && data[p + 2] > 224) {
            const hasTransparentNeighbor =
              (x > 0 && visited[i - 1]) ||
              (x < w - 1 && visited[i + 1]) ||
              (y > 0 && visited[i - w]) ||
              (y < h - 1 && visited[i + w]);
            if (hasTransparentNeighbor) {
              data[p + 3] = Math.round(data[p + 3] * 0.3);
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);
        if (!cancelled) {
          setProcessedSrc(canvas.toDataURL('image/png'));
        }
      } catch {
        // Keep original src if canvas processing fails
      }
    };
    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [src, threshold]);

  return processedSrc;
}

export const RingHero: React.FC<RingHeroProps> = ({ isRingLocked, onRingLocked }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const brideHandRef = useRef<HTMLDivElement | null>(null);
  const groomHandRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const maxProgressRef = useRef(0);
  const [progressDisplay, setProgressDisplay] = useState(0);

  const brideSrc = useTransparentCutoutSrc('/assets/bride-hand.png', 236);
  const groomSrc = useTransparentCutoutSrc('/assets/groom-hand.png', 236);
  const ringSrc = useTransparentCutoutSrc('/assets/ring.png', 240);

  useEffect(() => {
    const container = containerRef.current;
    const brideEl = brideHandRef.current;
    const groomEl = groomHandRef.current;
    const ringEl = ringRef.current;
    if (!container || !brideEl || !groomEl || !ringEl) return;

    const applyCrossedComposition = (t: number) => {
      // Ease curve for ultra-smooth cinematic deceleration as hands meet
      const eased = 1 - Math.pow(1 - t, 1.35);

      // 1. Bride's hand: enters from UPPER-LEFT, moving diagonally down-right
      const brideLeft = 14 + eased * 25; // 14% -> 39%
      const brideTop = 2 + eased * 31;   // 2% -> 33%
      gsap.set(brideEl, {
        left: `${brideLeft}%`,
        top: `${brideTop}%`,
        xPercent: -50,
        yPercent: -50,
        rotation: -32,
      });

      // 2. Groom's hand: enters from LOWER-RIGHT, moving diagonally up-left
      const groomLeft = 86 - eased * 27; // 86% -> 59%
      const groomTop = 98 - eased * 34;  // 98% -> 64%
      gsap.set(groomEl, {
        left: `${groomLeft}%`,
        top: `${groomTop}%`,
        xPercent: -50,
        yPercent: -50,
        rotation: -52,
      });

      // 3. Engagement ring is mounted inside brideHandRef, sliding gently from fingertip (85%) to ring-finger base (72.5%)
      const ringTopOnFinger = 86 - eased * 13.5;
      gsap.set(ringEl, {
        left: '57.5%',
        top: `${ringTopOnFinger}%`,
        xPercent: -50,
        yPercent: -50,
        scale: 0.92 + eased * 0.14,
        opacity: 0.85 + eased * 0.15,
      });
    };

    // Persistent completion state: never separate or restart once locked
    if (isRingLocked || maxProgressRef.current >= 0.98) {
      maxProgressRef.current = 1;
      applyCrossedComposition(1);
      return;
    }

    applyCrossedComposition(maxProgressRef.current);

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.9,
      onUpdate: (self) => {
        if (maxProgressRef.current >= 0.98) {
          applyCrossedComposition(1);
          return;
        }

        // One-way latch: progress only moves forward
        const next = Math.max(maxProgressRef.current, self.progress);
        maxProgressRef.current = next;
        setProgressDisplay(next);
        applyCrossedComposition(next);

        if (next >= 0.98) {
          maxProgressRef.current = 1;
          setProgressDisplay(1);
          applyCrossedComposition(1);
          onRingLocked();
          self.kill();
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, [isRingLocked, onRingLocked]);

  return (
    <section ref={containerRef} className="relative h-[320vh] w-full bg-[#FFFDF9]">
      <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-between overflow-hidden px-5 pt-16 pb-8">
        {/* Opening Message Header with generous breathing room */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="z-20 w-full max-w-[360px] text-center"
        >
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#14213D]/75 uppercase">
            Sumer &amp; Lynda Varte
          </p>
          <p className="mt-2 font-serif text-[22px] leading-snug italic text-[#C5A059]">
            &ldquo;Two souls. One promise. One beautiful beginning.&rdquo;
          </p>
        </motion.div>

        {/* Minimal & Elegant Ivory/Champagne Stage: Crossed Diagonal X-Shaped Hands */}
        <div className="relative my-auto h-[58vh] max-h-[500px] w-full overflow-hidden rounded-[2rem] border border-[#C5A059]/35 bg-gradient-to-br from-[#FFFDF9] via-[#F8F4EC] to-[#FFFDF9] shadow-[0_22px_55px_rgba(20,33,61,0.08)]">
          {/* Soft champagne & ivory radial lighting */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(197,160,89,0.16)_0%,rgba(248,244,236,0.35)_55%,transparent_100%)]" />

          {/* 1. Groom's Hand — Lower-Right diagonal approach (cradling beneath) */}
          <div
            ref={groomHandRef}
            className="pointer-events-none absolute z-10 w-[68%] will-change-transform"
            style={{
              WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 18%, black 100%)',
              maskImage: 'linear-gradient(to top, transparent 0%, black 18%, black 100%)',
            }}
          >
            <img
              src={groomSrc}
              alt="Groom's hand reaching diagonally from lower-right"
              className="h-auto w-full drop-shadow-[0_-8px_22px_rgba(20,33,61,0.1)] select-none"
              draggable={false}
            />
          </div>

          {/* 2. Bride's Hand — Upper-Left diagonal approach with Engagement Ring physically on ring finger */}
          <div
            ref={brideHandRef}
            className="pointer-events-none absolute z-20 w-[68%] will-change-transform"
            style={{
              WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 18%, black 100%)',
              maskImage: 'linear-gradient(to bottom, transparent 0%, black 18%, black 100%)',
            }}
          >
            <img
              src={brideSrc}
              alt="Bride's hand reaching diagonally from upper-left"
              className="h-auto w-full drop-shadow-[0_10px_22px_rgba(20,33,61,0.12)] select-none"
              draggable={false}
            />

            {/* Engagement Ring physically aligned to the bride's ring finger */}
            <div
              ref={ringRef}
              className="pointer-events-none absolute z-30 w-[19%] will-change-transform"
            >
              <img
                src={ringSrc}
                alt="Illuminated solitaire engagement ring on bride's ring finger"
                className="h-auto w-full drop-shadow-[0_4px_14px_rgba(197,160,89,0.65)] select-none"
                draggable={false}
              />

              {/* Subtle Diamond Glint & Champagne Gold Shimmer on Lock */}
              <AnimatePresence>
                {isRingLocked && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: [0, 1, 0.35], scale: [0.5, 1.8, 1.25] }}
                    transition={{ duration: 1.4, ease: 'easeOut' }}
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                  >
                    <div className="h-16 w-16 rounded-full bg-[radial-gradient(circle,rgba(255,253,249,0.95)_0%,rgba(197,160,89,0.6)_45%,transparent_80%)]" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Instruction / Permanent Lock Status */}
        <div className="z-20 flex h-12 items-center justify-center text-center">
          <AnimatePresence mode="wait">
            {!isRingLocked ? (
              <motion.div
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                className="animate-float-slow flex flex-col items-center gap-1.5"
              >
                <span className="text-[11px] font-medium tracking-[0.16em] text-[#14213D]/75 uppercase">
                  Scroll slowly to unite the hands ↓
                </span>
                <div className="h-1 w-32 overflow-hidden rounded-full bg-[#14213D]/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#14213D] to-[#C5A059] transition-all duration-100"
                    style={{ width: `${Math.round(progressDisplay * 100)}%` }}
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="locked"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-[11.5px] font-semibold tracking-[0.2em] text-[#14213D] uppercase"
              >
                Joined Forever • Scroll to Continue ↓
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
