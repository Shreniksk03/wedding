import React from 'react';

export const NavyFloralCorner: React.FC<{ className?: string; flip?: boolean }> = ({
  className = '',
  flip = false,
}) => (
  <svg
    viewBox="0 0 140 140"
    fill="none"
    className={`pointer-events-none select-none ${flip ? 'scale-x-[-1] scale-y-[-1]' : ''} ${className}`}
  >
    {/* Delicate navy botanical leaves & blossoms with gold accents */}
    <path
      d="M12 118 C18 76, 42 42, 86 22"
      stroke="#14213D"
      strokeOpacity="0.28"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M28 96 C20 74, 24 52, 40 38"
      stroke="#C5A059"
      strokeOpacity="0.45"
      strokeWidth="1"
      strokeLinecap="round"
    />
    {/* Petals */}
    <ellipse cx="44" cy="54" rx="11" ry="5" transform="rotate(-35 44 54)" fill="#14213D" fillOpacity="0.14" stroke="#14213D" strokeOpacity="0.3" strokeWidth="0.8" />
    <ellipse cx="64" cy="36" rx="10" ry="4.5" transform="rotate(-15 64 36)" fill="#14213D" fillOpacity="0.12" stroke="#14213D" strokeOpacity="0.28" strokeWidth="0.8" />
    <ellipse cx="28" cy="76" rx="10" ry="4.5" transform="rotate(-65 28 76)" fill="#14213D" fillOpacity="0.14" stroke="#14213D" strokeOpacity="0.28" strokeWidth="0.8" />
    {/* Blossom */}
    <circle cx="38" cy="38" r="5" fill="#C5A059" fillOpacity="0.35" />
    <circle cx="38" cy="38" r="2" fill="#14213D" fillOpacity="0.55" />
    <circle cx="92" cy="20" r="3" fill="#C5A059" fillOpacity="0.55" />
    <circle cx="76" cy="48" r="2.2" fill="#14213D" fillOpacity="0.35" />
  </svg>
);

export const CrossEmblem: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#C5A059]/45 bg-[#FFFDF9] shadow-[0_4px_14px_rgba(20,33,61,0.06)] ${className}`}
  >
    <svg
      viewBox="0 0 24 24"
      className="h-4.5 w-4.5 text-[#14213D]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <path d="M12 3v18M7.5 8.5h9" />
    </svg>
  </div>
);

export const FloralDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`mx-auto flex items-center justify-center gap-3 ${className}`}>
    <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#C5A059]/55" />
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#14213D]/65" fill="none">
      <path
        d="M12 3 C14 7, 17 10, 21 12 C17 14, 14 17, 12 21 C10 17, 7 14, 3 12 C7 10, 10 7, 12 3 Z"
        fill="#C5A059"
        fillOpacity="0.3"
        stroke="currentColor"
        strokeWidth="1.1"
      />
    </svg>
    <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#C5A059]/55" />
  </div>
);
