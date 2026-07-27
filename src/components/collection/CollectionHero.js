'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import WatchVisual from '@/components/product/WatchVisual';
import { getByCollection } from '@/data/products';
import { collections } from '@/data/collections';

export default function CollectionHero({ collection }) {
  const items = getByCollection(collection.id);
  const showcase = items[0];
  const count = items.length;

  return (
    <section className="relative overflow-hidden border-b border-hairline">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{ background: `radial-gradient(90% 100% at 80% 0%, ${collection.accent}, transparent 55%)` }}
      />
      <div className="grain absolute inset-0 opacity-30" />

      <div className="container-luxe relative py-14">
        <motion.nav
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}
          className="flex items-center gap-2 text-[0.66rem] uppercase tracking-wide2 text-muted"
        >
          <Link href="/" className="hover:text-cream">Home</Link>
          <ChevronRight size={12} className="text-muted/50" />
          <Link href="/watches" className="hover:text-cream">Collections</Link>
          <ChevronRight size={12} className="text-muted/50" />
          <span className="text-gold-300">{collection.name}</span>
        </motion.nav>

        <div className="mt-10 grid items-center gap-12 lg:grid-cols-2">
          <div>
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }} className="eyebrow">
              {collection.subtitle} · Since {collection.year}
            </motion.p>
            <div className="mt-4 overflow-hidden">
              <motion.h1
                initial={{ y: '110%' }} animate={{ y: '0%' }} transition={{ duration: 1, delay: 0.15, ease: [0.19, 1, 0.22, 1] }}
                className="font-serif text-6xl font-light leading-none text-cream sm:text-7xl lg:text-8xl"
              >
                {collection.name}
              </motion.h1>
            </div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.7 }} className="mt-3 font-serif text-2xl font-light italic text-gold-200">
              {collection.tagline}
            </motion.p>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.7 }} className="mt-6 max-w-lg text-pretty leading-relaxed text-muted">
              {collection.description}
            </motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.7 }} className="mt-8 flex items-center gap-8">
              <div>
                <p className="font-serif text-3xl font-light text-cream">{count}</p>
                <p className="text-[0.62rem] uppercase tracking-luxe text-muted">References</p>
              </div>
              <div className="h-10 w-px bg-hairline" />
              <div className="flex -space-x-3">
                {collections.filter((c) => c.id !== collection.id).slice(0, 4).map((c) => (
                  <Link key={c.id} href={`/collections/${c.id}`} title={c.name} className="grid h-10 w-10 place-items-center rounded-full border border-hairline bg-ink text-[0.6rem] uppercase tracking-wide text-muted transition-colors hover:border-gold-500/50 hover:text-gold-200">
                    {c.name.slice(0, 2)}
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 1, ease: [0.19, 1, 0.22, 1] }}
            className="relative flex justify-center"
          >
            <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px]" style={{ background: `${collection.accent}22` }} />
            <div className="w-3/5 max-w-xs animate-float lg:w-3/4">
              <WatchVisual product={showcase} animate className="h-full w-full drop-shadow-[0_40px_80px_rgba(0,0,0,0.6)]" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
