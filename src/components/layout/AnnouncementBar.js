'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { announcements } from '@/data/site';

export default function AnnouncementBar() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % announcements.length), 4200);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative z-50 border-b border-hairline bg-ink-950 text-cream">
      <div className="container-luxe flex h-9 items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.p
            key={i}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
            className="text-[0.62rem] uppercase tracking-luxe text-muted"
          >
            {announcements[i]}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
