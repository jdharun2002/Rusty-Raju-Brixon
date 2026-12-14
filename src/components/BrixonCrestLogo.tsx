import React from 'react';

interface BrixonCrestLogoProps {
  variant?: 'plaque' | 'compact';
  className?: string;
}

/**
 * Bespoke coachbuilder-inspired vertical crest monogram for Rusty-Raju-Brixon.
 * Inspired by classic vertical double-letter automotive plaques while remaining
 * structurally distinct: dual opposing architectural "R" columns flanking a
 * central "B" keystone under a coursed-masonry crown.
 */
export const BrixonCrestLogo: React.FC<BrixonCrestLogoProps> = ({
  variant = 'plaque',
  className = '',
}) => {
  if (variant === 'compact') {
    return (
      <svg
        viewBox="0 0 44 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="rrbCompactGold" x1="0" y1="0" x2="44" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F0D794" />
            <stop offset="50%" stopColor="#C2943E" />
            <stop offset="100%" stopColor="#8C6622" />
          </linearGradient>
        </defs>
        <rect
          x="1.5"
          y="1.5"
          width="41"
          height="57"
          rx="3"
          fill="#0D0F13"
          stroke="url(#rrbCompactGold)"
          strokeWidth="2"
        />
        <rect
          x="4.5"
          y="4.5"
          width="35"
          height="51"
          rx="1.5"
          stroke="url(#rrbCompactGold)"
          strokeOpacity="0.45"
          strokeWidth="0.75"
        />
        <line x1="5" y1="14.5" x2="39" y2="14.5" stroke="url(#rrbCompactGold)" strokeWidth="0.9" />
        <line x1="5" y1="45.5" x2="39" y2="45.5" stroke="url(#rrbCompactGold)" strokeWidth="0.9" />

        {/* Architectural brick crown ticks */}
        <path d="M12 9.5H19M21 9.5H23M25 9.5H32" stroke="url(#rrbCompactGold)" strokeWidth="1.4" strokeLinecap="square" />

        {/* Interlocked R · B · R structural monogram */}
        <text
          x="22"
          y="34.5"
          textAnchor="middle"
          fill="url(#rrbCompactGold)"
          fontFamily="'Playfair Display', Georgia, serif"
          fontWeight="700"
          fontSize="15.5"
          letterSpacing="-1.2"
        >
          RRB
        </text>
        <path d="M12 50.8H32" stroke="url(#rrbCompactGold)" strokeOpacity="0.65" strokeWidth="1" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 210 296"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Rusty-Raju-Brixon bespoke architectural crest emblem"
    >
      <defs>
        <linearGradient id="rrbBezelGold" x1="15" y1="10" x2="195" y2="286" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5E1A4" />
          <stop offset="30%" stopColor="#C99B44" />
          <stop offset="65%" stopColor="#A67A2C" />
          <stop offset="100%" stopColor="#E6C77A" />
        </linearGradient>
        <linearGradient id="rrbObsidianField" x1="105" y1="8" x2="105" y2="288" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1A1D24" />
          <stop offset="50%" stopColor="#0D0F13" />
          <stop offset="100%" stopColor="#07080A" />
        </linearGradient>
        <linearGradient id="rrbMonogramFill" x1="40" y1="78" x2="170" y2="215" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FAF0CE" />
          <stop offset="45%" stopColor="#D4A64E" />
          <stop offset="100%" stopColor="#9A6E22" />
        </linearGradient>
      </defs>

      {/* Outer chamfered coachbuilder frame */}
      <path
        d="M16 4 H194 L206 16 V280 L194 292 H16 L4 280 V16 Z"
        fill="url(#rrbObsidianField)"
        stroke="url(#rrbBezelGold)"
        strokeWidth="3.2"
      />

      {/* Inner hairline filigree border */}
      <path
        d="M21 12 H189 L198 21 V275 L189 284 H21 L12 275 V21 Z"
        stroke="url(#rrbBezelGold)"
        strokeOpacity="0.6"
        strokeWidth="1"
      />

      {/* Subtle vertical architectural fluting inside center chamber */}
      <g stroke="#C99B44" strokeOpacity="0.09" strokeWidth="1">
        <line x1="35" y1="68" x2="35" y2="228" />
        <line x1="55" y1="68" x2="55" y2="228" />
        <line x1="155" y1="68" x2="155" y2="228" />
        <line x1="175" y1="68" x2="175" y2="228" />
      </g>

      {/* Compartment horizontal divider bars */}
      <line x1="14" y1="64" x2="196" y2="64" stroke="url(#rrbBezelGold)" strokeWidth="2" />
      <line x1="20" y1="68" x2="190" y2="68" stroke="url(#rrbBezelGold)" strokeOpacity="0.45" strokeWidth="0.75" />

      <line x1="14" y1="232" x2="196" y2="232" stroke="url(#rrbBezelGold)" strokeWidth="2" />
      <line x1="20" y1="228" x2="190" y2="228" stroke="url(#rrbBezelGold)" strokeOpacity="0.45" strokeWidth="0.75" />

      {/* Top compartment: Masonry keystone ornament + RUSTY · RAJU */}
      <g stroke="url(#rrbBezelGold)" strokeWidth="1.2">
        <rect x="86" y="18" width="12" height="5" fill="#C99B44" fillOpacity="0.35" />
        <rect x="100" y="18" width="10" height="5" fill="#C99B44" fillOpacity="0.75" />
        <rect x="112" y="18" width="12" height="5" fill="#C99B44" fillOpacity="0.35" />
      </g>
      <text
        x="105"
        y="48"
        textAnchor="middle"
        fill="url(#rrbMonogramFill)"
        fontFamily="'Playfair Display', Georgia, serif"
        fontWeight="700"
        fontSize="18.5"
        letterSpacing="2.8"
      >
        RUSTY · RAJU
      </text>

      {/* Center Grand Monogram: Interlocking R - R - B architectural heraldry */}
      {/* Subtle circular crest halo behind monogram */}
      <circle
        cx="105"
        cy="148"
        r="58"
        stroke="url(#rrbBezelGold)"
        strokeOpacity="0.22"
        strokeWidth="1"
        strokeDasharray="3 4"
      />

      {/* Left architectural R (offset upward-left) */}
      <text
        x="67"
        y="165"
        textAnchor="middle"
        fill="url(#rrbMonogramFill)"
        fontFamily="'Playfair Display', Georgia, serif"
        fontWeight="700"
        fontSize="82"
      >
        R
      </text>

      {/* Right interlocking R (shifted subtly inward & lower, overlapping classic plaque rhythm) */}
      <text
        x="104"
        y="181"
        textAnchor="middle"
        fill="url(#rrbMonogramFill)"
        fillOpacity="0.92"
        stroke="#0D0F13"
        strokeWidth="2.5"
        paintOrder="stroke"
        fontFamily="'Playfair Display', Georgia, serif"
        fontWeight="700"
        fontSize="82"
      >
        R
      </text>

      {/* Bold structural B keystone on right */}
      <text
        x="145"
        y="168"
        textAnchor="middle"
        fill="url(#rrbMonogramFill)"
        stroke="#0D0F13"
        strokeWidth="2.8"
        paintOrder="stroke"
        fontFamily="'Playfair Display', Georgia, serif"
        fontWeight="700"
        fontSize="84"
      >
        B
      </text>

      {/* Precision plumb-line accent below monogram */}
      <line x1="56" y1="204" x2="154" y2="204" stroke="url(#rrbBezelGold)" strokeOpacity="0.55" strokeWidth="1" />
      <polygon points="105,209 109,215 105,221 101,215" fill="url(#rrbBezelGold)" />

      {/* Bottom compartment: BRIXON */}
      <text
        x="105"
        y="265"
        textAnchor="middle"
        fill="url(#rrbMonogramFill)"
        fontFamily="'Playfair Display', Georgia, serif"
        fontWeight="700"
        fontSize="24"
        letterSpacing="5.5"
      >
        BRIXON
      </text>

      {/* Four corner architectural rivets */}
      <circle cx="23" cy="23" r="2.1" fill="url(#rrbBezelGold)" />
      <circle cx="187" cy="23" r="2.1" fill="url(#rrbBezelGold)" />
      <circle cx="23" cy="273" r="2.1" fill="url(#rrbBezelGold)" />
      <circle cx="187" cy="273" r="2.1" fill="url(#rrbBezelGold)" />
    </svg>
  );
};
