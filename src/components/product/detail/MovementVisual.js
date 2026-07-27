'use client';

import { useId } from 'react';
import { motion } from 'framer-motion';

// Stylised exhibition caseback — a hand-finished movement with rotor,
// bridges, Côtes de Genève striping, and jewels.
const METALS = {
  yellowgold: '#C9A24A', rosegold: '#C98C6B', platinum: '#C3C7CC',
  steel: '#AEB4BB', titanium: '#93979C', bronze: '#A9743E',
};

export default function MovementVisual({ product, className = '', large = false }) {
  const uid = useId().replace(/:/g, '');
  const metal = METALS[product?.caseMetal] || '#AEB4BB';
  const g = (n) => `${n}-${uid}`;

  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label={`${product?.name || ''} movement`}>
        <defs>
          <radialGradient id={g('plate')} cx="42%" cy="38%" r="75%">
            <stop offset="0%" stopColor="#3a3a38" />
            <stop offset="60%" stopColor="#26261f" />
            <stop offset="100%" stopColor="#161611" />
          </radialGradient>
          <linearGradient id={g('rotor')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f0d59b" />
            <stop offset="45%" stopColor={metal} />
            <stop offset="100%" stopColor="#5c4a24" />
          </linearGradient>
          <radialGradient id={g('case')} cx="50%" cy="40%" r="70%">
            <stop offset="0%" stopColor="#e8e8e8" stopOpacity="0.9" />
            <stop offset="100%" stopColor={metal} />
          </radialGradient>
        </defs>

        {/* caseback ring */}
        <circle cx="200" cy="200" r="196" fill={`url(#${g('case')})`} />
        <circle cx="200" cy="200" r="182" fill="#0c0c0a" />
        {/* engraved text ring */}
        <path id={g('textpath')} d="M 200 200 m -168 0 a 168 168 0 1 1 336 0" fill="none" />
        <text fontSize="11" letterSpacing="4" fill={metal} opacity="0.7" fontFamily="var(--font-sans)">
          <textPath href={`#${g('textpath')}`} startOffset="4%">
            AETERNA · {product?.caliber || 'AE-200'} · {product?.jewels || '28 jewels'} · GENÈVE
          </textPath>
        </text>

        {/* sapphire opening */}
        <circle cx="200" cy="200" r="150" fill={`url(#${g('plate')})`} stroke={metal} strokeWidth="1" strokeOpacity="0.4" />

        {/* Côtes de Genève striping */}
        <g clipPath={`url(#${g('clip')})`} opacity="0.5">
          <clipPath id={g('clip')}><circle cx="200" cy="200" r="150" /></clipPath>
          {Array.from({ length: 20 }).map((_, i) => (
            <line key={i} x1={60 + i * 15} y1="40" x2={20 + i * 15} y2="360" stroke="#ffffff" strokeWidth="6" strokeOpacity="0.04" />
          ))}
        </g>

        {/* bridges */}
        <path d="M120 150 Q200 120 280 160 Q300 220 250 270 Q180 300 130 250 Q100 200 120 150 Z" fill="#2a2a22" stroke={metal} strokeWidth="1" strokeOpacity="0.3" />
        {/* jewels */}
        {[[150, 160], [250, 170], [230, 250], [160, 240], [200, 200]].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="7" fill="#b8434f" opacity="0.85" />
            <circle cx={x} cy={y} r="3.5" fill="#e06b78" />
          </g>
        ))}
        {/* screws */}
        {[[110, 110], [290, 110], [290, 290], [110, 290]].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="6" fill={metal} opacity="0.6" />
            <line x1={x - 4} y1={y} x2={x + 4} y2={y} stroke="#000" strokeWidth="1" opacity="0.5" />
          </g>
        ))}

        {/* oscillating rotor */}
        <motion.g
          style={{ originX: '200px', originY: '200px' }}
          animate={{ rotate: [0, 22, -14, 8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M200 200 L120 90 A150 150 0 0 1 280 90 Z" fill={`url(#${g('rotor')})`} opacity="0.92" />
          <circle cx="200" cy="200" r="16" fill="#1a1a17" stroke={metal} strokeWidth="1.5" />
          <circle cx="200" cy="200" r="6" fill={metal} />
          {/* rotor engraving */}
          <text x="200" y="118" textAnchor="middle" fontSize="9" letterSpacing="2" fill="#3a2c14" fontFamily="var(--font-serif)">AETERNA</text>
        </motion.g>

        {/* balance wheel */}
        <motion.g
          style={{ originX: '270px', originY: '270px' }}
          animate={{ rotate: [12, -12, 12] }}
          transition={{ duration: 0.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="270" cy="270" r="26" fill="none" stroke={metal} strokeWidth="2.5" opacity="0.7" />
          <line x1="244" y1="270" x2="296" y2="270" stroke={metal} strokeWidth="2" opacity="0.6" />
          <line x1="270" y1="244" x2="270" y2="296" stroke={metal} strokeWidth="2" opacity="0.6" />
        </motion.g>
      </svg>
    </div>
  );
}
