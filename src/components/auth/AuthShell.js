'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Logo from '@/components/layout/Logo';
import WatchVisual from '@/components/product/WatchVisual';
import { getProduct } from '@/data/products';

export default function AuthShell({ children, quote, product = 'celestial-moonphase', accent = '#5B6BA8' }) {
  const watch = getProduct(product);
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* brand panel */}
      <div className="relative hidden overflow-hidden border-r border-hairline lg:flex lg:flex-col lg:justify-between" style={{ background: `radial-gradient(90% 90% at 30% 20%, ${accent}2e, #0d0d0d 60%)` }}>
        <div className="grain absolute inset-0 opacity-30" />
        <div className="relative p-12">
          <Logo />
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
          className="relative flex flex-1 items-center justify-center px-16"
        >
          <div className="w-3/4 max-w-sm animate-float">
            <WatchVisual product={watch} animate className="h-full w-full drop-shadow-[0_40px_80px_rgba(0,0,0,0.6)]" />
          </div>
        </motion.div>
        <div className="relative p-12">
          <p className="max-w-md font-serif text-2xl font-light italic leading-snug text-cream/90">“{quote}”</p>
          <p className="mt-4 text-[0.62rem] uppercase tracking-luxe text-muted">AETERNA · Crafted for Generations</p>
        </div>
      </div>

      {/* form panel */}
      <div className="relative flex flex-col">
        <div className="flex items-center justify-between p-6 lg:p-8">
          <Link href="/" className="inline-flex items-center gap-2 text-[0.66rem] uppercase tracking-wide2 text-muted transition-colors hover:text-cream">
            <ArrowLeft size={13} /> Return home
          </Link>
          <div className="lg:hidden"><Logo mark={false} /></div>
        </div>
        <div className="flex flex-1 items-center justify-center px-6 pb-16 sm:px-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
            className="w-full max-w-md"
          >
            {children}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
