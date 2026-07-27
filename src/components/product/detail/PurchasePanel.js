'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Heart, Check, Truck, ShieldCheck, RotateCcw, Fingerprint, ChevronRight } from 'lucide-react';
import Stars from '@/components/ui/Stars';
import { useStore } from '@/context/StoreContext';
import { STRAPS } from '@/data/products';
import { getCollection } from '@/data/collections';
import { DIAL_LABELS } from './constants';
import { formatPrice, discountPct, cn } from '@/lib/utils';

export default function PurchasePanel({ product, dial, setDial, strap, setStrap }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const collection = getCollection(product.collection);
  const wished = isWishlisted(product.slug);
  const off = discountPct(product.price, product.oldPrice);

  const handleAdd = () => {
    addToCart({ slug: product.slug, strap, qty });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const lowStock = product.stockCount <= 5;

  return (
    <div className="lg:pt-4">
      <p className="text-[0.66rem] uppercase tracking-luxe text-gold-300/80">{collection?.name} · {product.reference}</p>
      <h1 className="mt-3 font-serif text-5xl font-light leading-none text-cream sm:text-6xl">{product.name}</h1>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <Stars rating={product.rating} size={15} />
          <span className="text-sm text-cream">{product.rating}</span>
        </div>
        <a href="#reviews" className="text-xs text-muted underline-offset-4 hover:text-gold-200 hover:underline">{product.reviewCount} reviews</a>
        <span className="h-3 w-px bg-hairline" />
        <span className={cn('flex items-center gap-1.5 text-xs', lowStock ? 'text-gold-200' : 'text-emerald-300/80')}>
          <span className={cn('h-1.5 w-1.5 rounded-full', lowStock ? 'bg-gold-300' : 'bg-emerald-400')} />
          {product.inStock ? (lowStock ? `Only ${product.stockCount} available` : 'In stock') : 'Made to order'}
        </span>
      </div>

      <p className="mt-6 text-pretty leading-relaxed text-muted">{product.shortDesc}</p>

      {/* price */}
      <div className="mt-7 flex items-baseline gap-4">
        <span className="font-serif text-4xl font-light text-cream">{formatPrice(product.price)}</span>
        {product.oldPrice && (
          <>
            <span className="text-lg text-muted/60 line-through">{formatPrice(product.oldPrice)}</span>
            <span className="border border-[#C0452F]/40 bg-[#C0452F]/10 px-2 py-0.5 text-[0.62rem] uppercase tracking-wide text-[#e08a7a]">Save {off}%</span>
          </>
        )}
      </div>
      <p className="mt-1.5 text-[0.72rem] text-muted">or {formatPrice(Math.round(product.price / 12))}/mo over 12 months, interest-free</p>

      {/* dial selector */}
      {product.dialOptions?.length > 1 && (
        <div className="mt-8">
          <div className="flex items-center justify-between">
            <p className="text-[0.66rem] uppercase tracking-luxe text-cream/80">Dial</p>
            <p className="text-xs text-muted">{DIAL_LABELS[dial] || dial}</p>
          </div>
          <div className="mt-3 flex gap-3">
            {product.dialOptions.map((d) => (
              <button
                key={d}
                onClick={() => setDial(d)}
                title={DIAL_LABELS[d]}
                className={cn('relative h-11 w-11 rounded-full border-2 transition-all', dial === d ? 'scale-105 border-gold-400' : 'border-hairline hover:border-muted')}
                style={{ background: dialSwatch(d) }}
              >
                {dial === d && <Check size={14} className="absolute inset-0 m-auto text-white mix-blend-difference" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* strap selector */}
      <div className="mt-7">
        <div className="flex items-center justify-between">
          <p className="text-[0.66rem] uppercase tracking-luxe text-cream/80">Strap &amp; Bracelet</p>
          <p className="text-xs text-muted">{STRAPS[strap]?.name}</p>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {product.straps.map((s) => {
            const opt = STRAPS[s];
            return (
              <button
                key={s}
                onClick={() => setStrap(s)}
                className={cn('flex items-center gap-3 border p-3 text-left transition-all', strap === s ? 'border-gold-500/60 bg-gold-500/5' : 'border-hairline hover:border-muted')}
              >
                <span className="h-8 w-8 shrink-0 rounded-full border border-hairline" style={{ background: opt.swatch }} />
                <span>
                  <span className={cn('block text-sm', strap === s ? 'text-cream' : 'text-muted')}>{opt.name}</span>
                  <span className="block text-[0.6rem] uppercase tracking-wide text-muted/60">{opt.kind}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* qty + add */}
      <div className="mt-8 flex items-stretch gap-3">
        <div className="flex items-center border border-hairline">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease" className="grid h-full w-11 place-items-center text-muted hover:text-cream"><Minus size={14} /></button>
          <span className="w-10 text-center text-sm text-cream">{qty}</span>
          <button onClick={() => setQty((q) => q + 1)} aria-label="Increase" className="grid h-full w-11 place-items-center text-muted hover:text-cream"><Plus size={14} /></button>
        </div>
        <button onClick={handleAdd} className="btn-gold group relative flex-1 overflow-hidden">
          <span className={cn('flex items-center gap-2 transition-all', added && 'opacity-0')}>
            <ShoppingBag size={16} /> Add to Cart · {formatPrice(product.price * qty)}
          </span>
          {added && (
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute inset-0 flex items-center justify-center gap-2 bg-gold-gradient text-ink">
              <Check size={16} /> Added to cart
            </motion.span>
          )}
        </button>
        <button onClick={() => toggleWishlist(product.slug)} aria-label="Wishlist" className={cn('grid w-14 place-items-center border transition-colors', wished ? 'border-gold-500/50 bg-gold-500/10 text-gold-300' : 'border-hairline text-muted hover:text-cream')}>
          <Heart size={18} fill={wished ? 'currentColor' : 'none'} />
        </button>
      </div>

      <button className="btn-outline mt-3 w-full">Reserve in Boutique</button>

      {/* assurances */}
      <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden border border-hairline bg-hairline text-xs">
        {[
          { Icon: Truck, t: 'Complimentary delivery', s: product.shipping.eta },
          { Icon: ShieldCheck, t: `${product.warranty.years}-year warranty`, s: 'Transferable' },
          { Icon: RotateCcw, t: '30-day returns', s: 'Concierge handled' },
          { Icon: Fingerprint, t: 'Authenticated', s: 'Numbered & ledgered' },
        ].map((a, i) => (
          <div key={i} className="flex items-start gap-3 bg-ink p-4">
            <a.Icon size={16} className="mt-0.5 shrink-0 text-gold-400" />
            <div>
              <p className="text-cream">{a.t}</p>
              <p className="text-[0.66rem] text-muted">{a.s}</p>
            </div>
          </div>
        ))}
      </div>

      <a href="#specifications" className="mt-5 flex items-center justify-between border-b border-hairline pb-3 text-sm text-muted transition-colors hover:text-cream">
        Full specifications <ChevronRight size={15} />
      </a>
    </div>
  );
}

function dialSwatch(key) {
  const map = {
    champagne: '#EAD6A8', black: '#1a1a1a', ivory: '#F1EBDD', slate: '#525860',
    silver: '#E9EDF0', blue: '#2F72AD', green: '#2E6E4C', charcoal: '#3A3D42', white: '#FAFAF6',
  };
  return map[key] || '#333';
}
