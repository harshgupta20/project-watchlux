'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { nav } from '@/data/site';
import { collections } from '@/data/collections';
import { bestSellers } from '@/data/products';
import WatchVisual from '@/components/product/WatchVisual';
import { formatPrice } from '@/lib/utils';

export default function MegaMenu({ type, onNavigate }) {
  const feature = bestSellers[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
      className="glass-dark absolute inset-x-0 top-full hidden border-t border-hairline lg:block"
    >
      <div className="container-luxe py-10">
        {type === 'collections' ? (
          <div className="grid grid-cols-12 gap-10">
            <div className="col-span-8">
              <p className="eyebrow mb-6">The Collections</p>
              <div className="grid grid-cols-3 gap-x-8 gap-y-6">
                {collections.map((c, i) => (
                  <motion.div
                    key={c.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.5 }}
                  >
                    <Link href={`/collections/${c.id}`} onClick={onNavigate} className="group block">
                      <div className="flex items-baseline justify-between">
                        <h4 className="font-serif text-2xl font-light text-cream transition-colors group-hover:text-gold-200">{c.name}</h4>
                        <span className="text-[0.6rem] uppercase tracking-luxe text-muted">{c.year}</span>
                      </div>
                      <p className="mt-1 text-xs text-muted">{c.tagline}</p>
                      <div className="mt-2 h-px w-0 bg-gold-500/50 transition-all duration-500 group-hover:w-full" />
                    </Link>
                  </motion.div>
                ))}
              </div>
              <Link href="/watches" onClick={onNavigate} className="mt-8 inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-wide2 text-gold-200 hover:text-gold-100">
                View all watches <ArrowUpRight size={14} />
              </Link>
            </div>
            <div className="col-span-4">
              <Link href={`/watches/${feature.slug}`} onClick={onNavigate} className="group block border border-hairline bg-gradient-to-b from-surface to-ink p-6">
                <p className="eyebrow">Maison favourite</p>
                <div className="relative mx-auto aspect-square w-3/4">
                  <WatchVisual product={feature} className="h-full w-full" />
                </div>
                <h4 className="mt-2 font-serif text-2xl font-light text-cream group-hover:text-gold-200">{feature.name}</h4>
                <p className="text-sm text-muted">{formatPrice(feature.price)}</p>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-12 gap-10">
            <div className="col-span-5">
              <p className="eyebrow mb-6">Discover the Maison</p>
              <div className="space-y-1">
                {nav.discover.map((d) => (
                  <Link key={d.href} href={d.href} onClick={onNavigate} className="group flex items-center justify-between border-b border-hairline py-4">
                    <span className="font-serif text-2xl font-light text-cream transition-colors group-hover:text-gold-200">{d.name}</span>
                    <ArrowUpRight size={18} className="text-muted transition-all group-hover:translate-x-1 group-hover:text-gold-300" />
                  </Link>
                ))}
              </div>
            </div>
            <div className="col-span-7">
              <div className="grid h-full grid-cols-2 gap-6">
                <div className="relative flex flex-col justify-between overflow-hidden border border-hairline bg-gradient-to-br from-surface to-ink p-6 grain">
                  <p className="eyebrow">Craftsmanship</p>
                  <div>
                    <h4 className="font-serif text-3xl font-light leading-tight text-cream">Hand-finished, <br />under one roof.</h4>
                    <Link href="/craftsmanship" onClick={onNavigate} className="mt-4 inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-wide2 text-gold-200">
                      Enter the atelier <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
                <div className="relative flex flex-col justify-between overflow-hidden border border-hairline bg-gradient-to-br from-surface to-ink p-6 grain">
                  <p className="eyebrow">The Journal</p>
                  <div>
                    <h4 className="font-serif text-3xl font-light leading-tight text-cream">Stories of time, <br />told slowly.</h4>
                    <Link href="/journal" onClick={onNavigate} className="mt-4 inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-wide2 text-gold-200">
                      Read the Journal <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
