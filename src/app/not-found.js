'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Search, Compass } from 'lucide-react';
import WatchVisual from '@/components/product/WatchVisual';
import { getProduct } from '@/data/products';
import { collections } from '@/data/collections';

export default function NotFound() {
  const watch = getProduct('meridian-worldtimer');
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(100%_100%_at_50%_0%,rgba(184,138,68,0.1),transparent_55%)]" />
      <div className="grain absolute inset-0 opacity-30" />

      <div className="container-luxe relative grid items-center gap-12 lg:grid-cols-2">
        <div>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="eyebrow">Lost in time</motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="mt-5 font-serif text-[6rem] font-light leading-none text-cream sm:text-[9rem]"
          >
            4<span className="text-gold-gradient">0</span>4
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-4 max-w-md text-pretty leading-relaxed text-muted">
            This page seems to have wandered off its meridian. Even the finest movements keep imperfect company with broken links.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-9 flex flex-wrap gap-4">
            <Link href="/" className="btn-gold group"><ArrowLeft size={15} className="transition-transform group-hover:-translate-x-1" /> Return Home</Link>
            <Link href="/watches" className="btn-outline"><Search size={15} /> Browse Watches</Link>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }} className="mt-12">
            <p className="flex items-center gap-2 text-[0.62rem] uppercase tracking-luxe text-muted"><Compass size={13} className="text-gold-400" /> Perhaps you were seeking</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {collections.slice(0, 4).map((c) => (
                <Link key={c.id} href={`/collections/${c.id}`} className="border border-hairline px-4 py-2 text-sm text-muted transition-colors hover:border-gold-500/50 hover:text-cream">
                  {c.name}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
          className="relative flex justify-center"
        >
          <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/10 blur-[90px]" />
          <div className="w-2/3 max-w-sm animate-float">
            <WatchVisual product={watch} animate className="h-full w-full drop-shadow-[0_40px_80px_rgba(0,0,0,0.6)]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
