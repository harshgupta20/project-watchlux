'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, ArrowUpRight, TrendingUp } from 'lucide-react';
import WatchVisual from '@/components/product/WatchVisual';
import { products } from '@/data/products';
import { collections } from '@/data/collections';
import { useStore } from '@/context/StoreContext';
import { formatPrice } from '@/lib/utils';

const SUGGESTIONS = ['Tourbillon', 'Moonphase', 'Rose gold', 'GMT', 'Dive', 'Chronograph'];

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore();
  const [q, setQ] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
      document.body.style.overflow = 'hidden';
    } else {
      setQ('');
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setSearchOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setSearchOpen]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    return products
      .filter((p) =>
        [p.name, p.collection, p.category, p.movement, p.material, p.shortDesc, ...(p.dialOptions || [])]
          .join(' ')
          .toLowerCase()
          .includes(term)
      )
      .slice(0, 6);
  }, [q]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] bg-ink/90 backdrop-blur-xl"
        >
          <div className="container-luxe pt-10">
            <div className="flex items-center justify-end">
              <button onClick={() => setSearchOpen(false)} aria-label="Close search" className="flex items-center gap-2 text-xs uppercase tracking-wide2 text-muted hover:text-cream">
                Close <X size={18} />
              </button>
            </div>

            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.05, duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
              className="mx-auto mt-8 max-w-3xl"
            >
              <div className="flex items-center gap-4 border-b border-gold-500/40 pb-4">
                <Search size={26} className="text-gold-300" />
                <input
                  ref={inputRef}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search timepieces, collections, complications…"
                  className="flex-1 bg-transparent font-serif text-3xl font-light text-cream placeholder:text-muted/50 outline-none sm:text-4xl"
                />
              </div>

              {!q && (
                <div className="mt-8">
                  <p className="eyebrow"><TrendingUp size={13} /> Popular searches</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {SUGGESTIONS.map((s) => (
                      <button key={s} onClick={() => setQ(s)} className="border border-hairline px-4 py-2 text-sm text-muted transition-colors hover:border-gold-500/50 hover:text-cream">
                        {s}
                      </button>
                    ))}
                  </div>
                  <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {collections.slice(0, 3).map((c) => (
                      <Link key={c.id} href={`/collections/${c.id}`} onClick={() => setSearchOpen(false)} className="group border border-hairline p-5 transition-colors hover:border-gold-500/30">
                        <p className="text-[0.6rem] uppercase tracking-luxe text-gold-300/80">{c.subtitle}</p>
                        <p className="mt-2 font-serif text-2xl font-light text-cream group-hover:text-gold-200">{c.name}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {q && (
                <div className="mt-6 max-h-[55vh] overflow-y-auto no-scrollbar">
                  {results.length === 0 ? (
                    <p className="py-10 text-center text-muted">No timepieces match “{q}”. Try a collection or complication.</p>
                  ) : (
                    <div className="space-y-1">
                      {results.map((p, i) => (
                        <motion.div key={p.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                          <Link
                            href={`/watches/${p.slug}`}
                            onClick={() => setSearchOpen(false)}
                            className="group flex items-center gap-5 border-b border-hairline py-4"
                          >
                            <div className="h-16 w-14 shrink-0 border border-hairline bg-surface">
                              <WatchVisual product={p} className="h-full w-full" />
                            </div>
                            <div className="flex-1">
                              <p className="font-serif text-xl font-light text-cream group-hover:text-gold-200">{p.name}</p>
                              <p className="text-xs text-muted">{p.category} · {formatPrice(p.price)}</p>
                            </div>
                            <ArrowUpRight size={18} className="text-muted transition-all group-hover:translate-x-1 group-hover:text-gold-300" />
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
