'use client';

import { useId } from 'react';
import { motion } from 'framer-motion';

// ============================================================
// WatchVisual — procedurally renders a luxury timepiece as SVG
// from a product's caseMetal / dial / complication / style.
// Self-contained: no image assets required.
// Coordinate system: viewBox 0 0 400 430, dial centred at (200, 205).
// ============================================================

const METALS = {
  yellowgold: { l: '#F0D59B', m: '#C9A24A', d: '#856425', edge: '#F5E7B8' },
  rosegold: { l: '#F0C9B0', m: '#C98C6B', d: '#8A5537', edge: '#F6D8C6' },
  platinum: { l: '#F2F3F5', m: '#C3C7CC', d: '#7C818A', edge: '#FBFBFC' },
  steel: { l: '#EAEEF1', m: '#AEB4BB', d: '#697077', edge: '#F6F8FA' },
  titanium: { l: '#CDD0D4', m: '#93979C', d: '#565A5F', edge: '#DEE0E3' },
  bronze: { l: '#E0AE73', m: '#A9743E', d: '#674324', edge: '#EBC38F' },
};

const DIALS = {
  champagne: { c: '#EAD6A8', r: '#B0925C', txt: '#5c4a24' },
  black: { c: '#232323', r: '#050505', txt: '#c9c9c9' },
  ivory: { c: '#F1EBDD', r: '#D3C7AE', txt: '#6a5f47' },
  slate: { c: '#525860', r: '#1a1c1f', txt: '#c8ccd2' },
  silver: { c: '#E9EDF0', r: '#A9AFB6', txt: '#4b5057' },
  blue: { c: '#2F72AD', r: '#0C233B', txt: '#cfe2f2' },
  green: { c: '#2E6E4C', r: '#0C2419', txt: '#cfe8d8' },
  charcoal: { c: '#3A3D42', r: '#161719', txt: '#c2c6cc' },
  white: { c: '#FAFAF6', r: '#E2E2DA', txt: '#40403a' },
};

// Geometry
const CX = 200;
const CY = 205;
const R_CASE = 162;
const R_BEZEL = 150;
const R_RING = 133;
const R_DIAL = 129;
const R_MK = 114; // marker outer
const RED = '#C0452F';

function accentFor(caseMetal, dial) {
  if (dial === 'ivory') return '#3a4d78'; // flame-blued
  const m = METALS[caseMetal] || METALS.steel;
  return m.l;
}

const polar = (r, deg) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
};

export default function WatchVisual({
  product,
  caseMetal: metalProp,
  dial: dialProp,
  complication: compProp,
  style: styleProp,
  animate = false,
  className = '',
}) {
  const uid = useId().replace(/:/g, '');
  const caseMetal = metalProp || product?.caseMetal || 'steel';
  const dialKey = dialProp || product?.dial || 'black';
  const complication = compProp || product?.complication || 'none';
  const style = styleProp || product?.style || 'dress';

  const metal = METALS[caseMetal] || METALS.steel;
  const dial = DIALS[dialKey] || DIALS.black;
  const accent = accentFor(caseMetal, dialKey);
  const lume = ['black', 'blue', 'green', 'charcoal'].includes(dialKey);
  const g = (name) => `${name}-${uid}`;

  // Hour markers
  const markers = [];
  for (let i = 0; i < 12; i++) {
    const angle = i * 30;
    const isCardinal = i % 3 === 0;
    const [x, y] = polar(R_MK, angle);
    if (style === 'dive') {
      if (i === 0) {
        const [tx, ty] = polar(R_MK + 2, 0);
        markers.push(<polygon key={i} points={`${tx},${ty - 11} ${tx - 9},${ty + 8} ${tx + 9},${ty + 8}`} fill={lume ? '#C8E6D9' : accent} opacity="0.95" />);
      } else {
        markers.push(<circle key={i} cx={x} cy={y} r={isCardinal ? 8 : 5.5} fill={lume ? '#C8E6D9' : accent} opacity="0.92" />);
      }
    } else if (style === 'vintage') {
      const [ox, oy] = polar(R_MK + 7, angle);
      const [ix, iy] = polar(R_MK - 5, angle);
      markers.push(<line key={i} x1={ox} y1={oy} x2={ix} y2={iy} stroke={accent} strokeWidth={isCardinal ? 2.6 : 1.2} strokeLinecap="round" opacity="0.9" />);
    } else {
      const inner = isCardinal ? R_MK - 17 : R_MK - 10;
      const [x2, y2] = polar(inner, angle);
      markers.push(<line key={i} x1={x} y1={y} x2={x2} y2={y2} stroke={accent} strokeWidth={isCardinal ? 4 : 2.2} strokeLinecap="round" opacity="0.95" />);
    }
  }

  // Minute track
  const ticks = [];
  for (let i = 0; i < 60; i++) {
    if (i % 5 === 0) continue;
    const [x1, y1] = polar(R_DIAL - 2, i * 6);
    const [x2, y2] = polar(R_DIAL - 6, i * 6);
    ticks.push(<line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={dial.txt} strokeWidth="0.7" opacity="0.32" />);
  }

  const Subdial = ({ hour, r = 26, label, hand, dist = 58 }) => {
    const [scx, scy] = polar(dist, hour * 30);
    const tickEls = [];
    for (let t = 0; t < 12; t++) {
      const a = ((t * 30 - 90) * Math.PI) / 180;
      tickEls.push(<line key={t} x1={scx + (r - 3.5) * Math.cos(a)} y1={scy + (r - 3.5) * Math.sin(a)} x2={scx + r * Math.cos(a)} y2={scy + r * Math.sin(a)} stroke={dial.txt} strokeWidth="0.7" opacity="0.5" />);
    }
    return (
      <g>
        <circle cx={scx} cy={scy} r={r} fill={`url(#${g('subdial')})`} stroke={dial.txt} strokeWidth="0.6" strokeOpacity="0.25" />
        {tickEls}
        {label && <text x={scx} y={scy - r * 0.42} textAnchor="middle" fontSize="5.5" letterSpacing="0.5" fill={dial.txt} opacity="0.55" fontFamily="var(--font-sans)">{label}</text>}
        {hand !== undefined && <line x1={scx} y1={scy + r * 0.3} x2={scx + r * 0.7 * Math.cos(((hand - 90) * Math.PI) / 180)} y2={scy + r * 0.7 * Math.sin(((hand - 90) * Math.PI) / 180)} stroke={accent} strokeWidth="1.4" strokeLinecap="round" />}
        <circle cx={scx} cy={scy} r="1.8" fill={accent} />
      </g>
    );
  };

  const renderComplication = () => {
    switch (complication) {
      case 'chrono':
        return (<>
          <Subdial hour={3} label="60" hand={210} />
          <Subdial hour={9} label="30" hand={150} />
          <Subdial hour={6} label="12" hand={40} />
        </>);
      case 'smallseconds':
        return <Subdial hour={6} r={28} label="60" hand={120} />;
      case 'powerreserve': {
        const [px, py] = polar(58, 0);
        return (<>
          <path d={describeArc(px, py, 30, -62, 62)} fill="none" stroke={dial.txt} strokeWidth="1.8" opacity="0.4" />
          <text x={px - 26} y={py + 2} fontSize="5.5" fill={dial.txt} opacity="0.5">E</text>
          <text x={px + 22} y={py + 2} fontSize="5.5" fill={dial.txt} opacity="0.5">F</text>
          <line x1={px} y1={py} x2={px + 22} y2={py - 16} stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx={px} cy={py} r="2" fill={accent} />
          <Subdial hour={6} label="SEC" hand={90} />
        </>);
      }
      case 'moonphase': {
        const [mx, my] = polar(56, 180);
        return <MoonphaseAperture centerX={mx} cy={my} accent={accent} g={g} />;
      }
      case 'perpetual': {
        const [mx, my] = polar(52, 180);
        return (<>
          <Subdial hour={9} r={22} label="DAY" hand={110} dist={54} />
          <Subdial hour={3} r={22} label="DATE" hand={250} dist={54} />
          <Subdial hour={12} r={22} label="MONTH" hand={30} dist={52} />
          <MoonphaseAperture centerX={mx} cy={my} accent={accent} g={g} small />
        </>);
      }
      case 'tourbillon': {
        const [tx, ty] = polar(60, 180);
        return <TourbillonAperture centerX={tx} centerY={ty} accent={accent} metal={metal} />;
      }
      case 'gmt':
        return (<>
          {Array.from({ length: 24 }).map((_, i) => {
            const [x, y] = polar(92, i * 15);
            return <text key={i} x={x} y={y + 2.5} textAnchor="middle" fontSize="6" fill={i % 2 === 0 ? accent : dial.txt} opacity="0.7" fontFamily="var(--font-sans)">{i === 0 ? '24' : i}</text>;
          })}
          <g transform={`rotate(140 ${CX} ${CY})`}>
            <line x1={CX} y1={CY} x2={CX} y2={CY - 100} stroke={RED} strokeWidth="2.2" strokeLinecap="round" />
            <polygon points={`${CX},${CY - 112} ${CX - 5},${CY - 96} ${CX + 5},${CY - 96}`} fill={RED} />
          </g>
        </>);
      case 'worldtime':
        return (<>
          {Array.from({ length: 24 }).map((_, i) => {
            const [x1, y1] = polar(98, i * 15);
            const [x2, y2] = polar(104, i * 15);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={dial.txt} strokeWidth="0.7" opacity="0.5" />;
          })}
          <circle cx={CX} cy={CY} r="72" fill="none" stroke={dial.txt} strokeWidth="0.6" opacity="0.3" />
          <circle cx={CX} cy={CY} r="44" fill={`url(#${g('guilloche')})`} opacity="0.5" />
        </>);
      default:
        return null;
    }
  };

  const dateWindow = complication === 'gmt' && style !== 'dive';
  const [crownY] = [CY];
  const [dw_x, dw_y] = polar(92, 90);
  const crownX = CX + R_CASE - 2;

  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 400 430" className="h-full w-full" role="img" aria-label={product ? `${product.name} timepiece` : 'AETERNA timepiece'}>
        <defs>
          <linearGradient id={g('case')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={metal.l} /><stop offset="38%" stopColor={metal.m} /><stop offset="62%" stopColor={metal.d} /><stop offset="100%" stopColor={metal.m} />
          </linearGradient>
          <linearGradient id={g('bezel')} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor={metal.d} /><stop offset="45%" stopColor={metal.edge} /><stop offset="55%" stopColor={metal.l} /><stop offset="100%" stopColor={metal.d} />
          </linearGradient>
          <radialGradient id={g('dial')} cx="50%" cy="42%" r="72%">
            <stop offset="0%" stopColor={dial.c} /><stop offset="68%" stopColor={dial.c} /><stop offset="100%" stopColor={dial.r} />
          </radialGradient>
          <radialGradient id={g('subdial')} cx="50%" cy="45%" r="70%">
            <stop offset="0%" stopColor={dial.c} /><stop offset="100%" stopColor={dial.r} />
          </radialGradient>
          <linearGradient id={g('sheen')} x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" /><stop offset="30%" stopColor="#ffffff" stopOpacity="0.05" /><stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={g('guilloche')} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.08" /><stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <filter id={g('shadow')} x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="12" stdDeviation="16" floodColor="#000000" floodOpacity="0.5" />
          </filter>
        </defs>

        <g filter={`url(#${g('shadow')})`}>
          {/* lugs — four horns peeking beyond the case */}
          {[
            { x: 143, y: 34, rot: -16 },
            { x: 227, y: 34, rot: 16 },
            { x: 143, y: 342, rot: 16 },
            { x: 227, y: 342, rot: -16 },
          ].map((l, i) => (
            <rect key={i} x={l.x} y={l.y} width="30" height="66" rx="12" fill={`url(#${g('case')})`} transform={`rotate(${l.rot} ${l.x + 15} ${l.y + 33})`} />
          ))}

          {/* crown */}
          <rect x={crownX} y={crownY - 13} width="14" height="26" rx="3" fill={`url(#${g('case')})`} />
          <rect x={crownX + 4} y={crownY - 9} width="3.5" height="18" rx="1.5" fill={metal.d} opacity="0.5" />
          {/* chrono pushers */}
          {complication === 'chrono' && (<>
            <rect x={crownX - 2} y={crownY - 44} width="11" height="13" rx="3" fill={`url(#${g('case')})`} transform={`rotate(-32 ${crownX + 3} ${crownY - 38})`} />
            <rect x={crownX - 2} y={crownY + 31} width="11" height="13" rx="3" fill={`url(#${g('case')})`} transform={`rotate(32 ${crownX + 3} ${crownY + 38})`} />
          </>)}

          {/* case */}
          <circle cx={CX} cy={CY} r={R_CASE} fill={`url(#${g('case')})`} />
          <circle cx={CX} cy={CY} r={R_BEZEL} fill={`url(#${g('bezel')})`} />
          {style === 'dive' && <DiveBezel accent={accent} dial={dial} lume={lume} />}
          <circle cx={CX} cy={CY} r={R_RING} fill={metal.d} />

          {/* dial */}
          <circle cx={CX} cy={CY} r={R_DIAL} fill={`url(#${g('dial')})`} />
          <circle cx={CX} cy={CY} r={R_DIAL} fill="none" stroke={metal.l} strokeWidth="2.5" opacity="0.3" />

          {ticks}
          {Array.from({ length: 12 }).map((_, i) => {
            const [x1, y1] = polar(R_DIAL - 1, i * 30);
            const [x2, y2] = polar(R_DIAL - 7, i * 30);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={dial.txt} strokeWidth="1.2" opacity="0.5" />;
          })}

          {markers}

          {/* brand */}
          <text x={CX} y={CY - 52} textAnchor="middle" fontSize="13" letterSpacing="2.5" fill={dial.txt} fontFamily="var(--font-serif)" opacity="0.92">AETERNA</text>
          <text x={CX} y={CY - 39} textAnchor="middle" fontSize="5.5" letterSpacing="2" fill={dial.txt} opacity="0.55" fontFamily="var(--font-sans)">GENÈVE</text>
          {complication === 'none' && (
            <text x={CX} y={CY + 62} textAnchor="middle" fontSize="5.5" letterSpacing="1.8" fill={dial.txt} opacity="0.5" fontFamily="var(--font-sans)">
              {product?.movement?.toUpperCase().includes('MANUAL') ? 'MANUAL WIND' : 'AUTOMATIC'}
            </text>
          )}

          {renderComplication()}

          {dateWindow && (
            <g>
              <rect x={dw_x - 11} y={dw_y - 8} width="20" height="16" rx="1.5" fill="#f4f4f0" stroke={metal.d} strokeWidth="0.8" />
              <text x={dw_x - 1} y={dw_y + 4} textAnchor="middle" fontSize="10" fill="#1a1a1a" fontFamily="var(--font-sans)">14</text>
            </g>
          )}

          {/* hands */}
          {complication !== 'worldtime' && (<>
            <g transform={`rotate(305 ${CX} ${CY})`}>
              <path d={`M${CX} ${CY + 18} L${CX - 4.5} ${CY - 5} L${CX} ${CY - 70} L${CX + 4.5} ${CY - 5} Z`} fill={accent} stroke={metal.d} strokeWidth="0.5" />
            </g>
            <g transform={`rotate(60 ${CX} ${CY})`}>
              <path d={`M${CX} ${CY + 22} L${CX - 3.5} ${CY - 5} L${CX} ${CY - 102} L${CX + 3.5} ${CY - 5} Z`} fill={accent} stroke={metal.d} strokeWidth="0.5" />
            </g>
            {!['chrono', 'smallseconds', 'perpetual'].includes(complication) && (
              <motion.g
                style={{ originX: `${CX}px`, originY: `${CY}px` }}
                initial={{ rotate: 0 }}
                animate={animate ? { rotate: 360 } : { rotate: 200 }}
                transition={animate ? { duration: 60, repeat: Infinity, ease: 'linear' } : { duration: 0 }}
              >
                <line x1={CX} y1={CY + 28} x2={CX} y2={CY - 112} stroke={RED} strokeWidth="1.3" strokeLinecap="round" />
                <circle cx={CX} cy={CY - 84} r="3.5" fill="none" stroke={RED} strokeWidth="1.1" />
              </motion.g>
            )}
          </>)}
          <circle cx={CX} cy={CY} r="6" fill={`url(#${g('bezel')})`} stroke={metal.d} strokeWidth="0.8" />
          <circle cx={CX} cy={CY} r="2.2" fill={metal.d} />

          {/* crystal sheen */}
          <ellipse cx={CX - 34} cy={CY - 46} rx="100" ry="128" fill={`url(#${g('sheen')})`} opacity="0.7" transform={`rotate(-24 ${CX - 34} ${CY - 46})`} pointerEvents="none" />
        </g>
      </svg>
    </div>
  );
}

function DiveBezel({ accent, dial, lume }) {
  const ticks = [];
  for (let i = 0; i < 60; i++) {
    const a = ((i * 6 - 90) * Math.PI) / 180;
    const big = i % 5 === 0;
    ticks.push(<line key={i} x1={CX + 146 * Math.cos(a)} y1={CY + 146 * Math.sin(a)} x2={CX + (big ? 137 : 141) * Math.cos(a)} y2={CY + (big ? 137 : 141) * Math.sin(a)} stroke={i < 15 ? accent : '#e9e9e9'} strokeWidth={big ? 1.8 : 0.9} opacity={i < 15 ? 0.95 : 0.6} />);
  }
  return (
    <g>
      <circle cx={CX} cy={CY} r="146" fill="none" stroke={dial.r} strokeWidth="1" opacity="0.5" />
      {ticks}
      <circle cx={CX} cy={CY - 143} r="4" fill={lume ? '#C8E6D9' : accent} />
    </g>
  );
}

function MoonphaseAperture({ centerX, cy, accent, g, small }) {
  const r = small ? 18 : 27;
  return (
    <g>
      <clipPath id={g('moonclip')}>
        <path d={`M${centerX - r} ${cy} A${r} ${r} 0 0 1 ${centerX + r} ${cy} Z`} />
      </clipPath>
      <path d={`M${centerX - r} ${cy} A${r} ${r} 0 0 1 ${centerX + r} ${cy} Z`} fill="#0a1430" stroke={accent} strokeWidth="1" strokeOpacity="0.5" />
      <g clipPath={`url(#${g('moonclip')})`}>
        <circle cx={centerX - r * 0.35} cy={cy - r * 0.3} r={r * 0.42} fill="#E8E2C8" />
        <circle cx={centerX + r * 0.4} cy={cy - r * 0.15} r={r * 0.4} fill="#E8E2C8" opacity="0.85" />
        <circle cx={centerX - r * 0.6} cy={cy - r * 0.7} r="0.8" fill="#fff" />
        <circle cx={centerX + r * 0.2} cy={cy - r * 0.8} r="0.6" fill="#fff" />
        <circle cx={centerX + r * 0.75} cy={cy - r * 0.5} r="0.7" fill="#fff" />
      </g>
    </g>
  );
}

function TourbillonAperture({ centerX, centerY, accent, metal }) {
  return (
    <g>
      <circle cx={centerX} cy={centerY} r="30" fill="#0b0b0b" stroke={metal.l} strokeWidth="1.4" strokeOpacity="0.6" />
      <motion.g style={{ originX: `${centerX}px`, originY: `${centerY}px` }} animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}>
        <circle cx={centerX} cy={centerY} r="25" fill="none" stroke={accent} strokeWidth="1.4" />
        <line x1={centerX - 25} y1={centerY} x2={centerX + 25} y2={centerY} stroke={accent} strokeWidth="1.1" />
        <line x1={centerX} y1={centerY - 25} x2={centerX} y2={centerY + 25} stroke={accent} strokeWidth="1.1" />
        <circle cx={centerX} cy={centerY - 20} r="3.5" fill="none" stroke={accent} strokeWidth="1.2" />
        <circle cx={centerX} cy={centerY} r="3.5" fill={accent} />
      </motion.g>
    </g>
  );
}

function describeArc(cx, cy, r, startAngle, endAngle) {
  const pol = (angle) => {
    const a = ((angle - 90) * Math.PI) / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  };
  const [sx, sy] = pol(endAngle);
  const [ex, ey] = pol(startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${sx} ${sy} A ${r} ${r} 0 ${largeArc} 0 ${ex} ${ey}`;
}
