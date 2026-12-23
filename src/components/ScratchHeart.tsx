import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface Particle {
  id: number;
  x: number;
  y: number;
  angle: number;
  distance: number;
  size: number;
  color: string;
}

const CANVAS_SIZE = 240;

function drawHeartPath(ctx: CanvasRenderingContext2D, size: number) {
  const w = size;
  const h = size;
  ctx.beginPath();
  ctx.moveTo(w * 0.5, h * 0.85);
  ctx.bezierCurveTo(w * 0.14, h * 0.62, w * 0.06, h * 0.32, w * 0.27, h * 0.18);
  ctx.bezierCurveTo(w * 0.39, h * 0.1, w * 0.48, h * 0.19, w * 0.5, h * 0.28);
  ctx.bezierCurveTo(w * 0.52, h * 0.19, w * 0.61, h * 0.1, w * 0.73, h * 0.18);
  ctx.bezierCurveTo(w * 0.94, h * 0.32, w * 0.86, h * 0.62, w * 0.5, h * 0.85);
  ctx.closePath();
}

export const ScratchHeart: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const heartPixelIndicesRef = useRef<number[]>([]);
  const [isRevealed, setIsRevealed] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const hasTriggeredRef = useRef(false);

  const triggerCelebration = useCallback(() => {
    if (hasTriggeredRef.current) return;
    hasTriggeredRef.current = true;
    setIsRevealed(true);

    const colors = ['#C5A059', '#E6C98A', '#14213D', '#F3DCD9', '#FFFDF9'];
    const burst: Particle[] = Array.from({ length: 24 }, (_, i) => ({
      id: i,
      x: 120 + (Math.random() - 0.5) * 40,
      y: 115 + (Math.random() - 0.5) * 40,
      angle: (Math.PI * 2 * i) / 24 + (Math.random() - 0.5) * 0.3,
      distance: 55 + Math.random() * 78,
      size: 6 + Math.random() * 6,
      color: colors[i % colors.length],
    }));
    setParticles(burst);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    canvas.width = CANVAS_SIZE;
    canvas.height = CANVAS_SIZE;

    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    ctx.save();
    drawHeartPath(ctx, CANVAS_SIZE);
    ctx.clip();

    // Champagne-gold & navy-kissed metallic foil gradient
    const grad = ctx.createLinearGradient(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    grad.addColorStop(0, '#DFBE7E');
    grad.addColorStop(0.32, '#C5A059');
    grad.addColorStop(0.55, '#E2C3B7');
    grad.addColorStop(0.82, '#C5A059');
    grad.addColorStop(1, '#A67E38');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Subtle brushed foil lines
    ctx.strokeStyle = 'rgba(255, 253, 249, 0.24)';
    ctx.lineWidth = 1;
    for (let i = -CANVAS_SIZE; i < CANVAS_SIZE * 2; i += 8) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + CANVAS_SIZE * 0.45, CANVAS_SIZE);
      ctx.stroke();
    }

    ctx.fillStyle = 'rgba(20, 33, 61, 0.85)';
    ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SCRATCH HEART', CANVAS_SIZE / 2, CANVAS_SIZE / 2 + 4);
    ctx.restore();

    const imgData = ctx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE).data;
    const indices: number[] = [];
    for (let y = 0; y < CANVAS_SIZE; y += 4) {
      for (let x = 0; x < CANVAS_SIZE; x += 4) {
        const alphaIdx = (y * CANVAS_SIZE + x) * 4 + 3;
        if (imgData[alphaIdx] > 128) {
          indices.push(alphaIdx);
        }
      }
    }
    heartPixelIndicesRef.current = indices;
  }, []);

  const scratchAt = (clientX: number, clientY: number) => {
    if (hasTriggeredRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = CANVAS_SIZE / rect.width;
    const scaleY = CANVAS_SIZE / rect.height;
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    ctx.save();
    drawHeartPath(ctx, CANVAS_SIZE);
    ctx.clip();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const indices = heartPixelIndicesRef.current;
    if (indices.length === 0) return;
    const data = ctx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE).data;
    let cleared = 0;
    for (let i = 0; i < indices.length; i += 1) {
      if (data[indices[i]] < 128) {
        cleared += 1;
      }
    }
    if (cleared / indices.length >= 0.45) {
      triggerCelebration();
    }
  };

  return (
    <section className="px-5 py-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl border border-[#C5A059]/45 bg-[#FFFDF9] px-6 py-9 text-center shadow-[0_14px_40px_rgba(20,33,61,0.06)]"
      >
        <p className="text-[11px] font-semibold tracking-[0.24em] text-[#C5A059] uppercase">
          Save the Wedding Date
        </p>
        <h2 className="mt-1.5 font-serif text-[26px] font-medium text-[#14213D]">
          A special day is waiting to be discovered...
        </h2>
        <p className="mt-1.5 text-[12px] text-[#14213D]/65">
          {isRevealed ? 'Marked in grace & love' : 'Scratch inside the heart with your finger or mouse'}
        </p>

        {/* Heart Scratch Stage */}
        <div className="relative mx-auto mt-6 flex h-[240px] w-[240px] items-center justify-center select-none">
          {/* Underlying Date Reveal */}
          <div className="flex flex-col items-center justify-center px-4 text-center">
            <Sparkles className="mb-1.5 h-4 w-4 text-[#C5A059]" />
            <span className="font-serif text-[26px] leading-tight font-bold tracking-[0.06em] text-[#14213D]">
              21 JANUARY
            </span>
            <span className="mt-0.5 font-serif text-[24px] font-semibold tracking-[0.12em] text-[#C5A059]">
              2027
            </span>
          </div>

          <svg
            viewBox="0 0 240 240"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <path
              d="M120 204 C33.6 148.8 14.4 76.8 64.8 43.2 C93.6 24 115.2 45.6 120 67.2 C124.8 45.6 146.4 24 175.2 43.2 C225.6 76.8 206.4 148.8 120 204 Z"
              fill="none"
              stroke="#14213D"
              strokeOpacity="0.25"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
          </svg>

          <AnimatePresence>
            {!isRevealed && (
              <motion.canvas
                ref={canvasRef}
                exit={{ opacity: 0, scale: 1.06 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                onPointerDown={(e) => {
                  isDrawingRef.current = true;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  scratchAt(e.clientX, e.clientY);
                }}
                onPointerMove={(e) => {
                  if (!isDrawingRef.current) return;
                  scratchAt(e.clientX, e.clientY);
                }}
                onPointerUp={() => {
                  isDrawingRef.current = false;
                }}
                onPointerCancel={() => {
                  isDrawingRef.current = false;
                }}
                style={{ touchAction: 'none' }}
                className="absolute inset-0 h-full w-full cursor-pointer"
              />
            )}
          </AnimatePresence>

          {/* Sparkle & Petal Burst */}
          {particles.map((p) => (
            <motion.span
              key={p.id}
              initial={{ x: p.x - 120, y: p.y - 120, opacity: 1, scale: 0.4 }}
              animate={{
                x: p.x - 120 + Math.cos(p.angle) * p.distance,
                y: p.y - 120 + Math.sin(p.angle) * p.distance - 18,
                opacity: 0,
                scale: 1.25,
                rotate: 140,
              }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              style={{
                width: p.size,
                height: p.size * 1.35,
                backgroundColor: p.color,
              }}
              className="pointer-events-none absolute rounded-full"
            />
          ))}
        </div>

        <p className="mt-3 text-[13px] font-semibold tracking-[0.16em] text-[#14213D] uppercase">
          SUMER ❤️ LYNDA VARTE
        </p>
      </motion.div>
    </section>
  );
};
