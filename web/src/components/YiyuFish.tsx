import React from 'react';

export const YiyuFishLogo: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    className={className}
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="一鱼 Logo"
  >
    <path
      d="M7 18C10.5 11.5 17 9 23.5 11.5C26 12.5 28 14.5 29.5 18C28 21.5 26 23.5 23.5 24.5C17 27 10.5 24.5 7 18Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M7 18L2.5 13.5V22.5L7 18Z"
      fill="#F59E0B"
      fillOpacity="0.85"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    <circle cx="23.5" cy="16.5" r="1.6" fill="currentColor" />
    <path
      d="M19 14.5C18 16.5 18 19.5 19 21.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

export const YiyuFishMascot: React.FC<{ className?: string }> = ({ className = 'w-32 h-24' }) => (
  <svg
    className={`${className} overflow-visible`}
    viewBox="0 0 180 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="一鱼吉祥物"
  >
    {/* Soft warm glow behind the fish */}
    <ellipse cx="95" cy="60" rx="58" ry="30" fill="#FDE68A" fillOpacity="0.45" />

    {/* Floating animated bubbles */}
    <circle className="animate-bubble-1" cx="152" cy="34" r="4" stroke="#18181B" strokeWidth="1.6" />
    <circle className="animate-bubble-2" cx="163" cy="21" r="2.5" fill="#F59E0B" fillOpacity="0.85" />
    <circle className="animate-bubble-3" cx="145" cy="20" r="2" stroke="#18181B" strokeWidth="1.4" />

    {/* Swimming body group */}
    <g className="animate-fish-swim">
      {/* Tail fin with gentle wag */}
      <path
        className="animate-tail-wag"
        d="M44 60L22 42C24 54 24 66 22 78L44 60Z"
        fill="#F59E0B"
        fillOpacity="0.9"
        stroke="#18181B"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Dorsal fin */}
      <path
        d="M78 32L90 19L102 31"
        fill="#FDE68A"
        stroke="#18181B"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Main fish body */}
      <path
        d="M44 60C58 34 86 25 114 34C126 38 134 46 140 60C134 74 126 82 114 86C86 95 58 86 44 60Z"
        fill="#FFFFFF"
        stroke="#18181B"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Minimalist round glasses & blinking geek eye */}
      <circle cx="116" cy="54" r="8" fill="#FFFBEB" stroke="#18181B" strokeWidth="2" />
      <circle className="animate-eye-blink" cx="117.5" cy="54" r="2.6" fill="#18181B" />
      <line x1="124" y1="53" x2="132" y2="51" stroke="#18181B" strokeWidth="1.8" strokeLinecap="round" />

      {/* Friendly smile */}
      <path
        d="M118 68C122 70 127 69 130 66"
        stroke="#18181B"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Gill / scale detail */}
      <path
        d="M96 48C92 55 92 65 96 72"
        stroke="#18181B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M80 54C78 58 78 62 80 66"
        stroke="#A1A1AA"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </g>
  </svg>
);
