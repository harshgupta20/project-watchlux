'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import WatchVisual from '@/components/product/WatchVisual';
import Reveal from '@/components/motion/Reveal';
import { getProduct } from '@/data/products';
import { formatPrice } from '@/lib/utils';

const piece = getProduct('abyss-verdant');

export default function LimitedEdition() {
  return (
    <section className="py-24">
      <div className="container-luxe">
        <Reveal direction="up">
          <div className="relative grid overflow-hidden border border-gold-500/20 bg-[radial-gradient(140%_140%_at_100%_0%,rgba(46,125,143,0.18)_0%,#0d0d0d_55%)] lg:grid-cols-2">
            <div className="grain absolute inset-0 opacity-25" />

            <div className="relative flex flex-col justify-center p-10 lg:p-16">
              <div className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold-300" />
                <span className="text-[0.62rem] uppercase tracking-luxe text-gold-200">Limited Edition · {piece.limitedQty} pieces</span>
              </div>
              <h2 className="mt-5 font-serif text-5xl font-light leading-none text-cream sm:text-6xl">{piece.name}</h2>
              <p className="mt-5 max-w-md text-pretty leading-relaxed text-muted">{piece.description}</p>

              <div className="mt-7 flex items-baseline gap-4">
                <span className="font-serif text-3xl font-light text-cream">{formatPrice(piece.price)}</span>
                <span className="text-xs uppercase tracking-wide2 text-muted">Individually numbered</span>
              </div>

              {/* scarcity meter */}
              <div className="mt-6 max-w-sm">
                <div className="flex items-center justify-between text-[0.62rem] uppercase tracking-wide2 text-muted">
                  <span>Allocated</span>
                  <span className="text-gold-200">{piece.limitedQty - piece.stockCount} / {piece.limitedQty}</span>
                </div>
                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-surface">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${((piece.limitedQty - piece.stockCount) / piece.limitedQty) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, ease: [0.19, 1, 0.22, 1] }}
                    className="h-full bg-gold-gradient"
                  />
                </div>
                <p className="mt-2 text-[0.66rem] text-muted">Only {piece.stockCount} remaining in this allocation.</p>
              </div>

              <Link href={`/watches/${piece.slug}`} className="btn-gold group mt-8 self-start">
                Reserve Yours <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="relative flex items-center justify-center p-10">
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
                className="w-3/4 max-w-sm animate-float"
              >
                <WatchVisual product={piece} animate className="h-full w-full drop-shadow-[0_40px_80px_rgba(0,0,0,0.6)]" />
              </motion.div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
