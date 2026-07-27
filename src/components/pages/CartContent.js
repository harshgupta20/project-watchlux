'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, X, ShoppingBag, Tag, Gift, ShieldCheck, Truck, ArrowRight, Check, Lock } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import WatchVisual from '@/components/product/WatchVisual';
import RecentlyViewed from '@/components/product/RecentlyViewed';
import { useStore } from '@/context/StoreContext';
import { STRAPS } from '@/data/products';
import { getCollection } from '@/data/collections';
import { coupons } from '@/data/site';
import { formatPrice, cn } from '@/lib/utils';

export default function CartContent() {
  const { cartDetailed, cartSubtotal, updateQty, removeFromCart } = useStore();
  const [code, setCode] = useState('');
  const [applied, setApplied] = useState(null);
  const [error, setError] = useState('');
  const [gift, setGift] = useState(false);

  const applyCode = () => {
    const found = coupons.find((c) => c.code.toLowerCase() === code.trim().toLowerCase());
    if (found) { setApplied(found); setError(''); }
    else { setError('That code is not recognised.'); setApplied(null); }
  };

  const discount = applied ? Math.round(cartSubtotal * (applied.pct / 100)) : 0;
  const total = cartSubtotal - discount;

  if (cartDetailed.length === 0) {
    return (
      <>
        <PageHeader eyebrow="Your Selection" title="The Cart" breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Cart' }]} />
        <section className="py-24">
          <div className="container-luxe flex flex-col items-center justify-center text-center">
            <div className="grid h-20 w-20 place-items-center rounded-full border border-hairline"><ShoppingBag size={26} className="text-muted" /></div>
            <p className="mt-6 font-serif text-3xl font-light text-cream">Your cart is empty</p>
            <p className="mt-3 max-w-sm text-sm text-muted">Every great collection begins with a single piece.</p>
            <Link href="/watches" className="btn-gold mt-8">Explore the Collection</Link>
          </div>
        </section>
        <RecentlyViewed />
      </>
    );
  }

  return (
    <>
      <PageHeader eyebrow="Your Selection" title="The Cart" breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Cart' }]} />

      <section className="py-16">
        <div className="container-luxe grid gap-12 lg:grid-cols-[1fr_400px]">
          {/* items */}
          <div>
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <p className="text-sm text-muted"><span className="text-cream">{cartDetailed.length}</span> item{cartDetailed.length !== 1 ? 's' : ''}</p>
              <div className="flex items-center gap-2 text-[0.68rem] uppercase tracking-wide2 text-gold-200"><Truck size={14} /> Free insured delivery</div>
            </div>

            <AnimatePresence initial={false}>
              {cartDetailed.map((item) => {
                const strap = STRAPS[item.strap];
                const collection = getCollection(item.product.collection);
                return (
                  <motion.div
                    key={item.key}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex gap-5 border-b border-hairline py-6"
                  >
                    <Link href={`/watches/${item.slug}`} className="relative h-32 w-28 shrink-0 overflow-hidden border border-hairline bg-surface">
                      <WatchVisual product={item.product} className="h-full w-full p-2" />
                    </Link>
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-[0.6rem] uppercase tracking-luxe text-gold-300/80">{collection?.name}</p>
                          <Link href={`/watches/${item.slug}`}><h3 className="mt-1 font-serif text-2xl font-light text-cream hover:text-gold-100">{item.product.name}</h3></Link>
                          <p className="mt-1 text-xs text-muted">{strap?.name} · {item.product.reference}</p>
                        </div>
                        <button onClick={() => removeFromCart(item.key)} aria-label="Remove" className="text-muted transition-colors hover:text-[#C0452F]"><X size={18} /></button>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-4">
                        <div className="flex items-center border border-hairline">
                          <button onClick={() => updateQty(item.key, item.qty - 1)} aria-label="Decrease" className="grid h-9 w-9 place-items-center text-muted hover:text-cream"><Minus size={13} /></button>
                          <span className="w-10 text-center text-sm text-cream">{item.qty}</span>
                          <button onClick={() => updateQty(item.key, item.qty + 1)} aria-label="Increase" className="grid h-9 w-9 place-items-center text-muted hover:text-cream"><Plus size={13} /></button>
                        </div>
                        <span className="font-serif text-xl font-light text-cream">{formatPrice(item.lineTotal)}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* gift option */}
            <button onClick={() => setGift((v) => !v)} className="mt-6 flex w-full items-center gap-4 border border-hairline p-5 text-left transition-colors hover:border-gold-500/30">
              <span className={cn('grid h-5 w-5 place-items-center border transition-colors', gift ? 'border-gold-400 bg-gold-500/20' : 'border-hairline')}>{gift && <Check size={12} className="text-gold-200" />}</span>
              <Gift size={18} className="text-gold-400" />
              <div className="flex-1">
                <p className="text-sm text-cream">Make it a gift</p>
                <p className="text-xs text-muted">Complimentary maison gift wrapping, a handwritten card, and discreet pricing.</p>
              </div>
            </button>
            {gift && (
              <motion.textarea initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} placeholder="Your gift message…" rows={3} className="field-box mt-3 resize-none" />
            )}
          </div>

          {/* summary */}
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="border border-hairline bg-surface/40 p-7">
              <h2 className="font-serif text-2xl font-light text-cream">Order Summary</h2>

              {/* coupon */}
              <div className="mt-6">
                <label className="flex items-center gap-2 text-[0.66rem] uppercase tracking-wide2 text-muted"><Tag size={13} className="text-gold-400" /> Promotion code</label>
                <div className="mt-3 flex gap-2">
                  <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Enter code" className="field-box flex-1 uppercase" />
                  <button onClick={applyCode} className="btn-outline px-5 py-3">Apply</button>
                </div>
                {error && <p className="mt-2 text-xs text-[#e08a7a]">{error}</p>}
                {applied && <p className="mt-2 flex items-center gap-1.5 text-xs text-gold-200"><Check size={12} /> {applied.label} applied</p>}
                <p className="mt-2 text-[0.62rem] text-muted/60">Try <button onClick={() => setCode('MAISON10')} className="text-gold-300 underline">MAISON10</button> for 10% welcome credit.</p>
              </div>

              <div className="mt-6 space-y-3 border-t border-hairline pt-6 text-sm">
                <div className="flex justify-between text-muted"><span>Subtotal</span><span className="text-cream">{formatPrice(cartSubtotal)}</span></div>
                {discount > 0 && <div className="flex justify-between text-gold-200"><span>Discount ({applied.code})</span><span>−{formatPrice(discount)}</span></div>}
                <div className="flex justify-between text-muted"><span>Delivery</span><span className="text-cream">Complimentary</span></div>
                <div className="flex justify-between text-muted"><span>Duties &amp; taxes</span><span className="text-muted">Calculated at checkout</span></div>
              </div>

              <div className="mt-6 flex items-baseline justify-between border-t border-hairline pt-6">
                <span className="text-sm uppercase tracking-wide2 text-muted">Total</span>
                <span className="font-serif text-3xl font-light text-cream">{formatPrice(total)}</span>
              </div>

              <Link href="/checkout" className="btn-gold group mt-6 w-full">
                Proceed to Checkout <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </Link>

              <div className="mt-5 space-y-2.5 text-[0.68rem] text-muted">
                <p className="flex items-center gap-2"><Lock size={12} className="text-gold-400" /> Secure, encrypted checkout</p>
                <p className="flex items-center gap-2"><ShieldCheck size={12} className="text-gold-400" /> 8-year transferable warranty included</p>
                <p className="flex items-center gap-2"><Truck size={12} className="text-gold-400" /> Free, insured worldwide delivery</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <RecentlyViewed eyebrow="You May Also Admire" title="Recently Viewed" />
    </>
  );
}
