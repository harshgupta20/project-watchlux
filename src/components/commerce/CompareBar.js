'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Scale, ArrowRight } from 'lucide-react';
import WatchVisual from '@/components/product/WatchVisual';
import CompareModal from './CompareModal';
import { useStore } from '@/context/StoreContext';
import { getProduct } from '@/data/products';
import { formatPrice } from '@/lib/utils';

export default function CompareBar() {
  const { compare, toggleCompare, clearCompare } = useStore();
  const [open, setOpen] = useState(false);
  const items = compare.map(getProduct).filter(Boolean);

  return (
    <>
      <AnimatePresence>
        {items.length > 0 && !open && (
          <motion.div
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 120, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
            className="fixed inset-x-0 bottom-0 z-[75] px-4 pb-4"
          >
            <div className="glass mx-auto flex max-w-4xl items-center gap-4 px-5 py-4 shadow-lift">
              <div className="hidden items-center gap-2 text-gold-300 sm:flex">
                <Scale size={18} />
                <span className="text-[0.68rem] uppercase tracking-wide2">Compare</span>
              </div>
              <div className="flex flex-1 items-center gap-3 overflow-x-auto no-scrollbar">
                {items.map((p) => (
                  <div key={p.id} className="relative flex shrink-0 items-center gap-2 border border-hairline bg-ink/40 py-1.5 pl-1.5 pr-8">
                    <div className="h-9 w-8"><WatchVisual product={p} className="h-full w-full" /></div>
                    <div className="hidden sm:block">
                      <p className="text-xs text-cream">{p.name}</p>
                      <p className="text-[0.62rem] text-muted">{formatPrice(p.price)}</p>
                    </div>
                    <button onClick={() => toggleCompare(p.slug)} aria-label="Remove" className="absolute right-1.5 top-1/2 -translate-y-1/2 text-muted hover:text-cream">
                      <X size={13} />
                    </button>
                  </div>
                ))}
                {Array.from({ length: Math.max(0, 2 - items.length) }).map((_, i) => (
                  <div key={i} className="hidden h-12 w-16 shrink-0 place-items-center border border-dashed border-hairline text-[0.6rem] text-muted/50 sm:grid">
                    Add
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button onClick={clearCompare} className="text-[0.66rem] uppercase tracking-wide2 text-muted hover:text-cream">Clear</button>
                <button onClick={() => setOpen(true)} disabled={items.length < 2} className="btn-gold px-5 py-3 disabled:opacity-40">
                  Compare <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <CompareModal open={open} onClose={() => setOpen(false)} items={items} />
    </>
  );
}
