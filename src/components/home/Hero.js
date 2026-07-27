'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import WatchVisual from '@/components/product/WatchVisual';
import { getProduct } from '@/data/products';
import { collections } from '@/data/collections';

const hero = getProduct('celestial-moonphase');

export default function Hero() {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 20 });
  const tx = useSpring(useTransform(mx, [-0.5, 0.5], [-18, 18]), { stiffness: 80, damping: 20 });
  const ty = useSpring(useTransform(my, [-0.5, 0.5], [-14, 14]), { stiffness: 80, damping: 20 });

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const watchY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const onMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-[108px]"
    >
      {/* backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_-10%,#1a1710_0%,#0d0d0d_45%)]" />
      <div className="absolute inset-0 bg-vignette" />
      <div className="grain absolute inset-0 opacity-40" />

      {/* concentric decorative rings behind watch */}
      <motion.div style={{ y: watchY }} className="pointer-events-none absolute right-[6%] top-1/2 hidden -translate-y-1/2 lg:block">
        <div className="animate-spin-slow">
          <svg width="720" height="720" viewBox="0 0 720 720" className="opacity-[0.12]">
            <circle cx="360" cy="360" r="358" fill="none" stroke="#B88A44" strokeWidth="0.5" />
            <circle cx="360" cy="360" r="300" fill="none" stroke="#B88A44" strokeWidth="0.5" strokeDasharray="2 8" />
            <circle cx="360" cy="360" r="240" fill="none" stroke="#B88A44" strokeWidth="0.5" />
          </svg>
        </div>
      </motion.div>

      <div className="container-luxe relative z-10 grid w-full items-center gap-12 lg:grid-cols-2">
        {/* copy */}
        <motion.div style={{ y: textY, opacity: fade }} className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="eyebrow"
          >
            Haute Horlogerie · Genève · Est. 1927
          </motion.p>

          <h1 className="mt-6 font-serif text-6xl font-light leading-[0.95] text-cream sm:text-7xl lg:text-8xl">
            {['Crafted', 'for', 'Generations.'].map((word, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span
                  className="inline-block"
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1, delay: 0.15 + i * 0.12, ease: [0.19, 1, 0.22, 1] }}
                >
                  {i === 2 ? <span className="text-gold-gradient italic">{word}</span> : word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="mt-8 max-w-md text-pretty text-base leading-relaxed text-muted"
          >
            Mechanical timepieces conceived, engineered, and finished by hand in our Geneva atelier — objects of restraint built to outlive their makers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link href="/watches" className="btn-gold group">
              Discover the Collection
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/craftsmanship" className="btn-outline">
              Enter the Atelier
            </Link>
          </motion.div>
        </motion.div>

        {/* watch */}
        <motion.div style={{ y: watchY }} className="relative flex items-center justify-center perspective">
          <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/10 blur-[100px]" />
          <motion.div
            style={{ rotateX: rx, rotateY: ry, x: tx, y: ty }}
            className="preserve-3d relative w-[78%] max-w-md lg:w-full"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, filter: 'blur(16px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.4, delay: 0.3, ease: [0.19, 1, 0.22, 1] }}
              className="animate-float"
            >
              <WatchVisual product={hero} animate className="h-full w-full drop-shadow-[0_40px_80px_rgba(0,0,0,0.6)]" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* bottom marquee of collections */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 border-t border-hairline py-4">
        <div className="mask-fade-x flex overflow-hidden">
          <motion.div
            className="flex shrink-0 items-center gap-14 pr-14"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          >
            {[...collections, ...collections].map((c, i) => (
              <span key={i} className="flex items-center gap-14 whitespace-nowrap text-sm uppercase tracking-luxe text-muted/40">
                {c.name}
                <span className="h-1 w-1 rounded-full bg-gold-500/40" />
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* scroll cue */}
      <motion.div
        style={{ opacity: fade }}
        className="absolute bottom-14 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span className="text-[0.6rem] uppercase tracking-luxe text-muted">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <ChevronDown size={16} className="text-gold-300" />
        </motion.div>
      </motion.div>
    </section>
  );
}
