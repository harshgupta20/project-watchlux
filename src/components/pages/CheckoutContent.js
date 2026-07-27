'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Lock, ChevronRight, Truck, ShieldCheck, CreditCard, ArrowLeft } from 'lucide-react';
import Logo from '@/components/layout/Logo';
import WatchVisual from '@/components/product/WatchVisual';
import { useStore } from '@/context/StoreContext';
import { STRAPS } from '@/data/products';
import { savedCards } from '@/data/account';
import { formatPrice, cn } from '@/lib/utils';

const STEPS = ['Contact', 'Delivery', 'Payment'];

function Field({ label, className = '', ...props }) {
  return (
    <label className={cn('block', className)}>
      <span className="text-[0.62rem] uppercase tracking-wide2 text-muted">{label}</span>
      <input {...props} className="field-box mt-2" />
    </label>
  );
}

export default function CheckoutContent() {
  const router = useRouter();
  const { cartDetailed, cartSubtotal, clearCart } = useStore();
  const [step, setStep] = useState(0);
  const [ship, setShip] = useState('express');
  const [pay, setPay] = useState('card-1');
  const [placing, setPlacing] = useState(false);

  const total = cartSubtotal;

  const placeOrder = () => {
    setPlacing(true);
    setTimeout(() => {
      clearCart();
      router.push('/order-success');
    }, 1400);
  };

  if (cartDetailed.length === 0) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
        <p className="font-serif text-3xl font-light text-cream">Your cart is empty</p>
        <p className="mt-3 text-sm text-muted">Add a timepiece before proceeding to checkout.</p>
        <Link href="/watches" className="btn-gold mt-8">Explore the Collection</Link>
      </div>
    );
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* left: form */}
      <div className="flex flex-col border-r border-hairline">
        <div className="container-luxe max-w-xl py-10 lg:ml-auto lg:mr-0 lg:px-12">
          <div className="flex items-center justify-between">
            <Logo />
            <Link href="/cart" className="inline-flex items-center gap-2 text-[0.66rem] uppercase tracking-wide2 text-muted hover:text-cream"><ArrowLeft size={13} /> Back to cart</Link>
          </div>

          {/* stepper */}
          <div className="mt-10 flex items-center gap-2">
            {STEPS.map((s, i) => (
              <div key={s} className="flex flex-1 items-center gap-2">
                <div className={cn('flex items-center gap-2', i <= step ? 'text-gold-200' : 'text-muted')}>
                  <span className={cn('grid h-7 w-7 place-items-center rounded-full border text-xs transition-colors', i < step ? 'border-gold-500 bg-gold-gradient text-ink' : i === step ? 'border-gold-500 text-gold-200' : 'border-hairline')}>
                    {i < step ? <Check size={13} /> : i + 1}
                  </span>
                  <span className="hidden text-[0.66rem] uppercase tracking-wide2 sm:block">{s}</span>
                </div>
                {i < STEPS.length - 1 && <div className={cn('h-px flex-1', i < step ? 'bg-gold-500/50' : 'bg-hairline')} />}
              </div>
            ))}
          </div>

          <div className="mt-10 min-h-[420px]">
            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4 }}>
                {step === 0 && (
                  <div>
                    <h2 className="font-serif text-3xl font-light text-cream">Contact</h2>
                    <div className="mt-6 space-y-4">
                      <Field label="Email address" type="email" placeholder="you@example.com" defaultValue="a.whitmore@example.com" />
                      <Field label="Phone" type="tel" placeholder="+44 20 …" defaultValue="+44 20 7555 0198" />
                      <label className="flex items-center gap-3 pt-2 text-sm text-muted">
                        <span className="grid h-5 w-5 place-items-center border border-gold-400 bg-gold-500/20"><Check size={12} className="text-gold-200" /></span>
                        Keep me informed about my order and maison previews
                      </label>
                    </div>
                  </div>
                )}
                {step === 1 && (
                  <div>
                    <h2 className="font-serif text-3xl font-light text-cream">Delivery</h2>
                    <div className="mt-6 grid grid-cols-2 gap-4">
                      <Field label="First name" defaultValue="Alexander" />
                      <Field label="Last name" defaultValue="Whitmore" />
                    </div>
                    <Field label="Address" className="mt-4" defaultValue="18 Cadogan Square" />
                    <Field label="Apartment, suite (optional)" className="mt-4" defaultValue="Knightsbridge" />
                    <div className="mt-4 grid grid-cols-3 gap-4">
                      <Field label="City" defaultValue="London" />
                      <Field label="Postcode" defaultValue="SW1X 0HT" />
                      <Field label="Country" defaultValue="United Kingdom" />
                    </div>
                    <div className="mt-8">
                      <p className="text-[0.62rem] uppercase tracking-wide2 text-muted">Delivery method</p>
                      <div className="mt-3 space-y-3">
                        {[
                          { key: 'express', t: 'Express Insured · 3–5 days', s: 'Complimentary', d: 'Signature required, tamper-evident packaging' },
                          { key: 'salon', t: 'Collect from Geneva Salon', s: 'Complimentary', d: 'By appointment, hand-delivered by an advisor' },
                        ].map((o) => (
                          <button key={o.key} onClick={() => setShip(o.key)} className={cn('flex w-full items-center gap-4 border p-4 text-left transition-colors', ship === o.key ? 'border-gold-500/60 bg-gold-500/5' : 'border-hairline hover:border-muted')}>
                            <span className={cn('grid h-5 w-5 shrink-0 place-items-center rounded-full border', ship === o.key ? 'border-gold-400' : 'border-hairline')}>{ship === o.key && <span className="h-2.5 w-2.5 rounded-full bg-gold-gradient" />}</span>
                            <span className="flex-1">
                              <span className="block text-sm text-cream">{o.t}</span>
                              <span className="block text-xs text-muted">{o.d}</span>
                            </span>
                            <span className="text-sm text-gold-200">{o.s}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                {step === 2 && (
                  <div>
                    <h2 className="font-serif text-3xl font-light text-cream">Payment</h2>
                    <p className="mt-2 flex items-center gap-2 text-xs text-muted"><Lock size={12} className="text-gold-400" /> All transactions are secure and encrypted.</p>
                    <div className="mt-6 space-y-3">
                      {savedCards.map((c) => (
                        <button key={c.id} onClick={() => setPay(`card-${c.id}`)} className={cn('flex w-full items-center gap-4 border p-4 text-left transition-colors', pay === `card-${c.id}` ? 'border-gold-500/60 bg-gold-500/5' : 'border-hairline hover:border-muted')}>
                          <span className={cn('grid h-5 w-5 shrink-0 place-items-center rounded-full border', pay === `card-${c.id}` ? 'border-gold-400' : 'border-hairline')}>{pay === `card-${c.id}` && <span className="h-2.5 w-2.5 rounded-full bg-gold-gradient" />}</span>
                          <CreditCard size={18} className="text-gold-400" />
                          <span className="flex-1 text-sm text-cream">{c.brand} ending {c.last4}</span>
                          <span className="text-xs text-muted">{c.exp}</span>
                        </button>
                      ))}
                      <button onClick={() => setPay('new')} className={cn('flex w-full items-center gap-4 border p-4 text-left transition-colors', pay === 'new' ? 'border-gold-500/60 bg-gold-500/5' : 'border-hairline hover:border-muted')}>
                        <span className={cn('grid h-5 w-5 shrink-0 place-items-center rounded-full border', pay === 'new' ? 'border-gold-400' : 'border-hairline')}>{pay === 'new' && <span className="h-2.5 w-2.5 rounded-full bg-gold-gradient" />}</span>
                        <span className="text-sm text-cream">Use a new card</span>
                      </button>
                    </div>
                    {pay === 'new' && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-4 space-y-4 overflow-hidden">
                        <Field label="Card number" placeholder="0000 0000 0000 0000" />
                        <div className="grid grid-cols-2 gap-4">
                          <Field label="Expiry" placeholder="MM / YY" />
                          <Field label="CVC" placeholder="•••" />
                        </div>
                        <Field label="Name on card" placeholder="A. Whitmore" />
                      </motion.div>
                    )}
                    <div className="mt-6 border-t border-hairline pt-6">
                      <p className="text-[0.62rem] uppercase tracking-wide2 text-muted">Or pay over time</p>
                      <p className="mt-2 text-sm text-muted">Interest-free from <span className="text-cream">{formatPrice(Math.round(total / 12))}/mo</span> over 12 months at checkout.</p>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* nav */}
          <div className="mt-8 flex items-center gap-4">
            {step > 0 && <button onClick={() => setStep((s) => s - 1)} className="btn-ghost">Back</button>}
            {step < 2 ? (
              <button onClick={() => setStep((s) => s + 1)} className="btn-gold group ml-auto">Continue <ChevronRight size={15} /></button>
            ) : (
              <button onClick={placeOrder} disabled={placing} className="btn-gold group ml-auto min-w-[200px]">
                {placing ? 'Processing…' : <>Place Order · {formatPrice(total)} <Lock size={14} /></>}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* right: summary */}
      <div className="bg-ink-950">
        <div className="container-luxe max-w-xl py-10 lg:mr-auto lg:ml-0 lg:px-12">
          <div className="lg:sticky lg:top-10">
            <h2 className="font-serif text-2xl font-light text-cream">Your Order</h2>
            <div className="mt-6 space-y-5">
              {cartDetailed.map((item) => (
                <div key={item.key} className="flex gap-4">
                  <div className="relative h-20 w-16 shrink-0 border border-hairline bg-surface">
                    <WatchVisual product={item.product} className="h-full w-full p-1" />
                    <span className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-gold-gradient text-[0.6rem] font-semibold text-ink">{item.qty}</span>
                  </div>
                  <div className="flex flex-1 items-start justify-between">
                    <div>
                      <p className="font-serif text-lg font-light text-cream">{item.product.name}</p>
                      <p className="text-xs text-muted">{STRAPS[item.strap]?.name}</p>
                    </div>
                    <span className="text-sm text-cream">{formatPrice(item.lineTotal)}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-3 border-t border-hairline pt-6 text-sm">
              <div className="flex justify-between text-muted"><span>Subtotal</span><span className="text-cream">{formatPrice(cartSubtotal)}</span></div>
              <div className="flex justify-between text-muted"><span>Delivery</span><span className="text-cream">Complimentary</span></div>
              <div className="flex justify-between text-muted"><span>Duties &amp; taxes</span><span className="text-cream">Included</span></div>
            </div>
            <div className="mt-6 flex items-baseline justify-between border-t border-hairline pt-6">
              <span className="text-sm uppercase tracking-wide2 text-muted">Total</span>
              <span className="font-serif text-3xl font-light text-cream">{formatPrice(total)}</span>
            </div>

            <div className="mt-8 grid gap-3 border-t border-hairline pt-6 text-[0.68rem] text-muted">
              <p className="flex items-center gap-2"><Truck size={13} className="text-gold-400" /> Free insured delivery, signature required</p>
              <p className="flex items-center gap-2"><ShieldCheck size={13} className="text-gold-400" /> 8-year transferable warranty &amp; numbered certificate</p>
              <p className="flex items-center gap-2"><Lock size={13} className="text-gold-400" /> Encrypted, PCI-compliant payment</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
