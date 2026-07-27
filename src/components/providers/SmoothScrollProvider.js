'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

// A featherweight scroll experience: resets scroll on navigation and
// paints a gold progress rail at the very top of the viewport.
export default function SmoothScrollProvider({ children }) {
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }, [pathname]);

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 top-0 z-[100] h-[2px] w-full origin-left bg-gold-gradient"
        aria-hidden
      />
      {children}
    </>
  );
}
