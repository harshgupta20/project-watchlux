'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, ArrowRight, Truck } from 'lucide-react';
import WatchVisual from '@/components/product/WatchVisual';
import { useStore } from '@/context/StoreContext';
import { STRAPS } from '@/data/products';
import { formatPrice } from '@/lib/utils';

export default function CartDrawer() {
  const { cartOpen, setCartOpen, cartDetailed, cartCount, cartSubtotal, updateQty, removeFromCart } = useStore();

  const freeThreshold = 0; // shipping always free — show reassurance instead

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-[80] bg-ink/70 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
            className="fixed inset-y-0 right-0 z-[90] flex w-full max-w-md flex-col border-l border-hairline bg-ink-950"
          >
            <div className="flex items-center justify-between border-b border-hairline px-6 py-5">
              <div className="flex items-center gap-3">
                <ShoppingBag size={18} className="text-gold-300" />
                <h2 className="font-serif text-2xl font-light text-cream">Your Selection</h2>
                <span className="text-xs text-muted">({cartCount})</span>
              </div>
              <button onClick={() => setCartOpen(false)} aria-label="Close cart" className="text-muted hover:text-cream">
                <X size={22} />
              </button>
            </div>

            {cartDetailed.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-6 px-8 text-center">
                <div className="grid h-20 w-20 place-items-center rounded-full border border-hairline">
                  <ShoppingBag size={26} className="text-muted" />
                </div>
                <div>
                  <p className="font-serif text-2xl font-light text-cream">Your selection is empty</p>
                  <p className="mt-2 text-sm text-muted">Every great collection begins with a single piece.</p>
                </div>
                <Link href="/watches" onClick={() => setCartOpen(false)} className="btn-outline">
                  Explore the Collection
                </Link>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2 border-b border-hairline bg-gold-500/5 px-6 py-3 text-[0.7rem] text-gold-200">
                  <Truck size={14} /> Complimentary insured delivery included
                </div>
                <div className="flex-1 overflow-y-auto px-6 no-scrollbar">
                  <AnimatePresence initial={false}>
                    {cartDetailed.map((item) => {
                      const strap = STRAPS[item.strap];
                      return (
                        <motion.div
                          key={item.key}
                          layout
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                          className="flex gap-4 border-b border-hairline py-5"
                        >
                          <Link href={`/watches/${item.slug}`} onClick={() => setCartOpen(false)} className="relative h-24 w-20 shrink-0 overflow-hidden border border-hairline bg-surface">
                            <WatchVisual product={item.product} className="h-full w-full p-1" />
                          </Link>
                          <div className="flex flex-1 flex-col">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h3 className="font-serif text-lg font-light leading-tight text-cream">{item.product.name}</h3>
                                <p className="mt-0.5 text-[0.68rem] text-muted">{strap?.name || 'Standard strap'}</p>
                              </div>
                              <button onClick={() => removeFromCart(item.key)} aria-label="Remove" className="text-muted transition-colors hover:text-[#C0452F]">
                                <X size={16} />
                              </button>
                            </div>
                            <div className="mt-auto flex items-center justify-between pt-3">
                              <div className="flex items-center border border-hairline">
                                <button onClick={() => updateQty(item.key, item.qty - 1)} aria-label="Decrease" className="grid h-7 w-7 place-items-center text-muted hover:text-cream">
                                  <Minus size={12} />
                                </button>
                                <span className="w-8 text-center text-sm text-cream">{item.qty}</span>
                                <button onClick={() => updateQty(item.key, item.qty + 1)} aria-label="Increase" className="grid h-7 w-7 place-items-center text-muted hover:text-cream">
                                  <Plus size={12} />
                                </button>
                              </div>
                              <span className="text-sm text-cream">{formatPrice(item.lineTotal)}</span>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>

                <div className="border-t border-hairline px-6 py-6">
                  <div className="flex items-center justify-between text-sm text-muted">
                    <span>Subtotal</span>
                    <span className="text-lg font-light text-cream">{formatPrice(cartSubtotal)}</span>
                  </div>
                  <p className="mt-1 text-[0.68rem] text-muted/70">Taxes & duties calculated at checkout.</p>
                  <Link
                    href="/checkout"
                    onClick={() => setCartOpen(false)}
                    className="btn-gold group mt-5 w-full"
                  >
                    Proceed to Checkout
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link href="/cart" onClick={() => setCartOpen(false)} className="mt-3 block text-center text-[0.7rem] uppercase tracking-wide2 text-muted hover:text-cream">
                    View full cart
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
