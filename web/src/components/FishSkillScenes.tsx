import React from 'react';

const MiniFish: React.FC<{ x?: number; y?: number; scale?: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <g className="animate-fish-swim">
      <path
        className="animate-tail-wag"
        d="M22 24L9 14C10.5 21 10.5 27 9 34L22 24Z"
        fill="#F59E0B"
        stroke="#18181B"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M42 10L49 3L55 10"
        fill="#FDE68A"
        stroke="#18181B"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M22 24C30 9 47 5 64 11C71 13.5 76 18 80 24C76 30 71 34.5 64 37C47 43 30 39 22 24Z"
        fill="#FFFFFF"
        stroke="#18181B"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="65" cy="21" r="4.5" fill="#FFFBEB" stroke="#18181B" strokeWidth="1.6" />
      <circle className="animate-eye-blink" cx="66" cy="21" r="1.6" fill="#18181B" />
      <path d="M66 29C69 30.5 72 29.5 74 28" stroke="#18181B" strokeWidth="1.6" strokeLinecap="round" />
    </g>
  </g>
);

export const FishSkillScene: React.FC<{ skillId: string; className?: string }> = ({
  skillId,
  className = 'w-full h-32',
}) => {
  switch (skillId) {
    case 'yiyu-anti-slop':
      return (
        <svg className={className} viewBox="0 0 260 116" fill="none" aria-hidden="true">
          {/* Chaotic purple slop blocks on left */}
          <g transform="rotate(-8 42 54)">
            <rect x="20" y="34" width="38" height="22" rx="4" fill="#A855F7" fillOpacity="0.25" stroke="#9333EA" strokeWidth="1.5" strokeDasharray="3 2" />
            <rect x="28" y="64" width="32" height="18" rx="4" fill="#6366F1" fillOpacity="0.25" stroke="#4F46E5" strokeWidth="1.5" />
          </g>
          {/* Dashed transformation arrow */}
          <path d="M74 58H106" stroke="#A1A1AA" strokeWidth="1.5" strokeDasharray="3 3" strokeLinecap="round" />
          {/* Little fish swimming through */}
          <MiniFish x={74} y={32} scale={0.95} />
          {/* Clean aligned editorial cards on right */}
          <g className="animate-skill-float">
            <rect x="172" y="24" width="66" height="30" rx="7" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.8" />
            <line x1="182" y1="35" x2="218" y2="35" stroke="#18181B" strokeWidth="2" strokeLinecap="round" />
            <line x1="182" y1="43" x2="206" y2="43" stroke="#A1A1AA" strokeWidth="1.8" strokeLinecap="round" />
            <rect x="172" y="62" width="66" height="30" rx="7" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.8" />
            <rect x="182" y="71" width="24" height="10" rx="5" fill="#FDE68A" stroke="#18181B" strokeWidth="1.2" />
          </g>
        </svg>
      );

    case 'yiyu-saas-landing':
      return (
        <svg className={className} viewBox="0 0 260 116" fill="none" aria-hidden="true">
          <MiniFish x={36} y={40} scale={1.05} />
          {/* Floating warm gold coin balanced by the fish */}
          <g className="animate-skill-float">
            <circle cx="148" cy="48" r="20" fill="#FDE68A" stroke="#18181B" strokeWidth="2" />
            <circle cx="148" cy="48" r="13" stroke="#D97706" strokeWidth="1.4" strokeDasharray="3 2" />
            <text x="148" y="53" textAnchor="middle" fill="#18181B" fontSize="14" fontWeight="800" fontFamily="monospace">
              $
            </text>
          </g>
          {/* Pulsing compliance PASS stamp */}
          <g className="animate-skill-pulse">
            <rect x="184" y="34" width="54" height="26" rx="13" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.8" />
            <path d="M195 47L199 51L207 43" stroke="#15803D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <text x="213" y="51" fill="#15803D" fontSize="9.5" fontWeight="700" fontFamily="monospace">
              PASS
            </text>
          </g>
          <rect x="178" y="72" width="62" height="14" rx="4" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.4" />
          <line x1="186" y1="79" x2="230" y2="79" stroke="#A1A1AA" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'yiyu-ai-ux':
      return (
        <svg className={className} viewBox="0 0 260 116" fill="none" aria-hidden="true">
          <MiniFish x={24} y={38} scale={1} />
          {/* Smooth streaming chat box */}
          <rect x="122" y="22" width="114" height="72" rx="12" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />
          <circle cx="110" cy="48" r="3" className="animate-bubble-1" fill="#FDE68A" stroke="#18181B" strokeWidth="1.4" />
          <circle cx="118" cy="36" r="4" className="animate-bubble-2" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.4" />
          {/* Streaming text lines + cursor */}
          <line x1="136" y1="40" x2="216" y2="40" stroke="#18181B" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="136" y1="54" x2="202" y2="54" stroke="#71717A" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="136" y1="68" x2="180" y2="68" stroke="#71717A" strokeWidth="2.2" strokeLinecap="round" />
          <rect className="animate-skill-pulse" x="186" y="62" width="7" height="12" rx="1.5" fill="#F59E0B" />
        </svg>
      );

    case 'yiyu-motion-launch':
      return (
        <svg className={className} viewBox="0 0 260 116" fill="none" aria-hidden="true">
          <MiniFish x={24} y={40} scale={0.95} />
          {/* Clapperboard */}
          <g transform="translate(124, 24)">
            <rect x="0" y="16" width="98" height="50" rx="8" fill="#18181B" />
            <g className="animate-skill-clap">
              <rect x="0" y="2" width="98" height="14" rx="4" fill="#FDE68A" stroke="#18181B" strokeWidth="1.8" />
              <path d="M18 2L10 16M42 2L34 16M66 2L58 16M88 2L80 16" stroke="#18181B" strokeWidth="2" />
            </g>
            {/* Play triangle */}
            <path d="M44 33L58 41L44 49V33Z" fill="#F59E0B" />
            {/* 60fps looping progress track */}
            <rect x="12" y="56" width="74" height="4" rx="2" fill="#3F3F46" />
            <rect className="animate-skill-progress" x="12" y="56" width="74" height="4" rx="2" fill="#F59E0B" />
          </g>
        </svg>
      );

    case 'yiyu-cover-craft':
      return (
        <svg className={className} viewBox="0 0 260 116" fill="none" aria-hidden="true">
          <MiniFish x={24} y={38} scale={0.98} />
          {/* Floating hardcover book */}
          <g transform="translate(132, 18)">
            <g className="animate-skill-float">
              <rect x="0" y="0" width="92" height="78" rx="10" fill="#18181B" stroke="#18181B" strokeWidth="2" />
              {/* Brass spine */}
              <rect x="0" y="0" width="11" height="78" rx="4" fill="#E2A856" />
              {/* Clean right geometric emblem */}
              <circle cx="64" cy="34" r="14" stroke="#E2A856" strokeWidth="1.8" />
              <rect x="57" y="27" width="14" height="14" rx="3" fill="#D97757" />
              {/* Left negative space title bars */}
              <line x1="20" y1="54" x2="56" y2="54" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="20" y1="63" x2="42" y2="63" stroke="#A1A1AA" strokeWidth="2" strokeLinecap="round" />
              {/* Sweeping sheen */}
              <rect className="animate-skill-sheen" x="28" y="4" width="14" height="70" fill="#FFFFFF" fillOpacity="0.14" transform="skewX(-18)" />
            </g>
          </g>
        </svg>
      );

    case 'yiyu-craft-3d':
      return (
        <svg className={className} viewBox="0 0 260 116" fill="none" aria-hidden="true">
          <MiniFish x={18} y={40} scale={0.95} />
          {/* Isometric 3D craft island slab */}
          <g className="animate-skill-float" transform="translate(116, 16)">
            <path
              d="M64 14L118 36L64 58L10 36L64 14Z"
              fill="#FDE68A"
              stroke="#18181B"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M10 36L64 58V74L10 52V36Z"
              fill="#FFFFFF"
              stroke="#18181B"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M118 36L64 58V74L118 52V36Z"
              fill="#E7E5E4"
              stroke="#18181B"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* Miniature cabin + lighthouse */}
            <rect x="44" y="22" width="22" height="16" rx="2" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.6" />
            <path d="M40 23L55 12L70 23H40Z" fill="#F59E0B" stroke="#18181B" strokeWidth="1.6" strokeLinejoin="round" />
            <rect x="80" y="16" width="11" height="24" rx="2" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.6" />
            <circle cx="85.5" cy="14" r="4" fill="#FDE68A" stroke="#18181B" strokeWidth="1.4" />
          </g>
        </svg>
      );

    case 'yiyu-browser-qa':
    default:
      return (
        <svg className={className} viewBox="0 0 260 116" fill="none" aria-hidden="true">
          <MiniFish x={18} y={38} scale={0.92} />
          {/* Desktop frame */}
          <rect x="114" y="22" width="74" height="54" rx="7" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.8" />
          <line x1="114" y1="33" x2="188" y2="33" stroke="#E4E4E7" strokeWidth="1.5" />
          <circle cx="151" cy="54" r="9" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.6" />
          <path d="M147 54L150 57L156 51" stroke="#15803D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

          {/* Mobile frame */}
          <rect x="198" y="30" width="36" height="62" rx="7" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.8" />
          <circle cx="216" cy="60" r="8" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.6" />
          <path d="M212.5 60L215 62.5L220 57.5" stroke="#15803D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

          {/* Scanning magnifying glass */}
          <g className="animate-skill-scan">
            <circle cx="144" cy="54" r="13" fill="#FDE68A" fillOpacity="0.28" stroke="#18181B" strokeWidth="2.2" />
            <line x1="154" y1="64" x2="164" y2="74" stroke="#18181B" strokeWidth="3" strokeLinecap="round" />
          </g>
        </svg>
      );
  }
};
