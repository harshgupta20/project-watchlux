'use client';

import { motion } from 'framer-motion';

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-ink">
      <div className="grain absolute inset-0 opacity-30" />
      <div className="relative">
        {/* rotating gold ring with a single index */}
        <svg width="88" height="88" viewBox="0 0 88 88" className="text-gold-500">
          <circle cx="44" cy="44" r="40" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1.5" />
          <motion.circle
            cx="44" cy="44" r="40" fill="none" stroke="url(#loadg)" strokeWidth="1.5" strokeLinecap="round"
            strokeDasharray="60 251"
            animate={{ rotate: 360 }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '44px 44px' }}
          />
          <defs>
            <linearGradient id="loadg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E4CE9E" />
              <stop offset="100%" stopColor="#B88A44" />
            </linearGradient>
          </defs>
        </svg>
        <motion.span
          className="absolute inset-0 grid place-items-center font-serif text-lg uppercase tracking-[0.3em] text-cream"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        >
          Æ
        </motion.span>
      </div>
      <motion.p
        className="mt-8 text-[0.6rem] uppercase tracking-luxe text-muted"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        AETERNA
      </motion.p>
    </div>
  );
}
