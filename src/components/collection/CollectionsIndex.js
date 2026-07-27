'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import WatchVisual from '@/components/product/WatchVisual';
import { collections } from '@/data/collections';
import { getByCollection } from '@/data/products';
import { formatPrice } from '@/lib/utils';

export default function CollectionsIndex() {
  return (
    <section className="py-16">
      <div className="container-luxe space-y-6">
        {collections.map((c, i) => {
          const items = getByCollection(c.id);
          const from = Math.min(...items.map((p) => p.price));
          const showcase = items[0];
          const reversed = i % 2 === 1;
          return (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            >
              <Link
                href={`/collections/${c.id}`}
                className="group relative grid items-center overflow-hidden border border-hairline bg-gradient-to-br from-surface to-ink transition-colors duration-700 hover:border-gold-500/30 lg:grid-cols-2"
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-10 transition-opacity duration-700 group-hover:opacity-20"
                  style={{ background: `radial-gradient(80% 100% at ${reversed ? '80%' : '20%'} 50%, ${c.accent}, transparent 60%)` }}
                />
                <div className={`relative flex items-center justify-center p-12 lg:p-16 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="h-56 w-56 transition-transform duration-700 ease-luxe group-hover:scale-110 group-hover:-rotate-3 sm:h-64 sm:w-64">
                    <WatchVisual product={showcase} className="h-full w-full drop-shadow-2xl" />
                  </div>
                </div>

                <div className={`relative p-10 lg:p-16 ${reversed ? 'lg:order-1' : ''}`}>
                  <p className="text-[0.62rem] uppercase tracking-luxe text-gold-300/80">{c.subtitle} · Est. {c.year}</p>
                  <h2 className="mt-3 font-serif text-5xl font-light text-cream group-hover:text-gold-100 sm:text-6xl">{c.name}</h2>
                  <p className="mt-2 font-serif text-xl font-light italic text-muted">{c.tagline}</p>
                  <p className="mt-5 max-w-md text-pretty text-sm leading-relaxed text-muted">{c.description}</p>
                  <div className="mt-8 flex items-center gap-6">
                    <span className="inline-flex items-center gap-2 text-[0.72rem] uppercase tracking-wide2 text-gold-200">
                      Explore {c.name} <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </span>
                    <span className="text-sm text-muted">From {formatPrice(from)}</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
