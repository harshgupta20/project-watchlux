'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import WatchVisual from '@/components/product/WatchVisual';
import Stars from '@/components/ui/Stars';
import { useStore } from '@/context/StoreContext';
import { getCollection } from '@/data/collections';
import { formatPrice } from '@/lib/utils';

const ROWS = [
  { label: 'Price', get: (p) => formatPrice(p.price) },
  { label: 'Collection', get: (p) => getCollection(p.collection)?.name },
  { label: 'Movement', get: (p) => p.movement },
  { label: 'Caliber', get: (p) => p.caliber },
  { label: 'Power Reserve', get: (p) => p.powerReserve },
  { label: 'Case Material', get: (p) => p.material },
  { label: 'Case Diameter', get: (p) => p.caseSize },
  { label: 'Thickness', get: (p) => p.thickness },
  { label: 'Water Resistance', get: (p) => p.waterResistance },
  { label: 'Crystal', get: (p) => p.crystal },
];

export default function CompareModal({ open, onClose, items }) {
  const { addToCart } = useStore();
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-[97] bg-ink/85 backdrop-blur-md" />
          <div className="fixed inset-0 z-[98] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
              className="relative max-h-[90vh] w-full max-w-5xl overflow-auto border border-hairline bg-ink-900 no-scrollbar"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-hairline bg-ink-900/95 px-6 py-4 backdrop-blur">
                <h2 className="font-serif text-2xl font-light text-cream">Compare Timepieces</h2>
                <button onClick={onClose} aria-label="Close" className="text-muted hover:text-cream"><X size={22} /></button>
              </div>

              <div className="p-6">
                <div className="grid gap-4" style={{ gridTemplateColumns: `160px repeat(${items.length}, minmax(0,1fr))` }}>
                  <div />
                  {items.map((p) => (
                    <div key={p.id} className="text-center">
                      <div className="mx-auto h-32 w-28"><WatchVisual product={p} className="h-full w-full" /></div>
                      <Link href={`/watches/${p.slug}`} onClick={onClose} className="mt-2 block font-serif text-xl font-light text-cream hover:text-gold-200">{p.name}</Link>
                      <div className="mt-1 flex justify-center"><Stars rating={p.rating} size={12} /></div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 divide-y divide-hairline border-t border-hairline">
                  {ROWS.map((row) => (
                    <div key={row.label} className="grid items-center gap-4 py-3.5" style={{ gridTemplateColumns: `160px repeat(${items.length}, minmax(0,1fr))` }}>
                      <span className="text-[0.66rem] uppercase tracking-wide2 text-muted">{row.label}</span>
                      {items.map((p) => (
                        <span key={p.id} className="text-center text-sm text-cream/90">{row.get(p)}</span>
                      ))}
                    </div>
                  ))}
                </div>

                <div className="mt-6 grid gap-4" style={{ gridTemplateColumns: `160px repeat(${items.length}, minmax(0,1fr))` }}>
                  <div />
                  {items.map((p) => (
                    <button key={p.id} onClick={() => addToCart({ slug: p.slug, strap: p.straps[0] })} className="btn-outline py-3">
                      Add to Cart
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
