'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Heart, ArrowUpRight, ShieldCheck, Truck } from 'lucide-react';
import WatchVisual from '@/components/product/WatchVisual';
import Stars from '@/components/ui/Stars';
import Badge from '@/components/ui/Badge';
import { useStore } from '@/context/StoreContext';
import { getProduct, STRAPS } from '@/data/products';
import { getCollection } from '@/data/collections';
import { formatPrice } from '@/lib/utils';

export default function QuickView() {
  const { quickView, setQuickView, addToCart, toggleWishlist, isWishlisted } = useStore();
  const product = quickView ? getProduct(quickView) : null;
  const [strap, setStrap] = useState(null);

  useEffect(() => {
    if (product) setStrap(product.straps[0]);
    document.body.style.overflow = product ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [product]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setQuickView(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setQuickView]);

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickView(null)}
            className="fixed inset-0 z-[95] bg-ink/80 backdrop-blur-md"
          />
          <div className="fixed inset-0 z-[96] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
              className="relative grid w-full max-w-4xl overflow-hidden border border-hairline bg-ink-900 md:grid-cols-2"
            >
              <button onClick={() => setQuickView(null)} aria-label="Close" className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center border border-hairline bg-ink/40 text-muted backdrop-blur hover:text-cream">
                <X size={18} />
              </button>

              {/* Visual */}
              <div className="relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-surface to-ink p-8">
                <div className="absolute left-1/2 top-1/2 h-2/3 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/8 blur-3xl" />
                {product.badge && <div className="absolute left-5 top-5"><Badge variant={product.badge}>{product.badge}</Badge></div>}
                <WatchVisual product={product} dial={strap ? undefined : undefined} className="relative h-72 w-72" animate />
              </div>

              {/* Details */}
              <div className="flex flex-col p-8">
                <p className="text-[0.62rem] uppercase tracking-luxe text-gold-300/80">{getCollection(product.collection)?.name}</p>
                <h2 className="mt-2 font-serif text-4xl font-light text-cream">{product.name}</h2>
                <div className="mt-3 flex items-center gap-3">
                  <Stars rating={product.rating} size={14} />
                  <span className="text-xs text-muted">{product.reviewCount} reviews</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">{product.shortDesc}</p>

                <div className="mt-5 flex items-baseline gap-3">
                  <span className="text-2xl font-light text-cream">{formatPrice(product.price)}</span>
                  {product.oldPrice && <span className="text-sm text-muted/60 line-through">{formatPrice(product.oldPrice)}</span>}
                </div>

                {/* strap select */}
                <div className="mt-6">
                  <p className="text-[0.62rem] uppercase tracking-luxe text-muted">Strap</p>
                  <div className="mt-3 flex gap-2">
                    {product.straps.map((s) => {
                      const opt = STRAPS[s];
                      return (
                        <button
                          key={s}
                          onClick={() => setStrap(s)}
                          aria-label={opt.name}
                          className={`h-9 w-9 rounded-full border-2 transition-all ${strap === s ? 'border-gold-400 scale-110' : 'border-hairline'}`}
                          style={{ background: opt.swatch }}
                        />
                      );
                    })}
                  </div>
                  <p className="mt-2 text-xs text-muted">{STRAPS[strap]?.name}</p>
                </div>

                <div className="mt-auto space-y-3 pt-6">
                  <div className="flex gap-3">
                    <button onClick={() => { addToCart({ slug: product.slug, strap }); setQuickView(null); }} className="btn-gold flex-1">
                      Add to Cart
                    </button>
                    <button
                      onClick={() => toggleWishlist(product.slug)}
                      aria-label="Wishlist"
                      className={`grid w-12 place-items-center border transition-colors ${isWishlisted(product.slug) ? 'border-gold-500/50 bg-gold-500/10 text-gold-300' : 'border-hairline text-muted hover:text-cream'}`}
                    >
                      <Heart size={17} fill={isWishlisted(product.slug) ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  <Link href={`/watches/${product.slug}`} onClick={() => setQuickView(null)} className="flex items-center justify-center gap-2 text-[0.7rem] uppercase tracking-wide2 text-muted hover:text-gold-200">
                    View full details <ArrowUpRight size={14} />
                  </Link>
                  <div className="flex items-center justify-center gap-6 border-t border-hairline pt-4 text-[0.66rem] text-muted">
                    <span className="flex items-center gap-1.5"><Truck size={13} className="text-gold-400" /> Free delivery</span>
                    <span className="flex items-center gap-1.5"><ShieldCheck size={13} className="text-gold-400" /> 8-yr warranty</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
