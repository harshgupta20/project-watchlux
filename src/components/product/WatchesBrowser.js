'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SlidersHorizontal, X, Check, ChevronDown } from 'lucide-react';
import ProductCard from './ProductCard';
import { products as ALL, priceRange } from '@/data/products';
import { collections, materials, complications, categories } from '@/data/collections';
import { formatPrice, cn } from '@/lib/utils';

const SORTS = [
  { key: 'featured', label: 'Featured' },
  { key: 'price-asc', label: 'Price · Low to High' },
  { key: 'price-desc', label: 'Price · High to Low' },
  { key: 'rating', label: 'Highest Rated' },
  { key: 'newest', label: 'New Arrivals' },
];

const PAGE_SIZE = 9;

function FilterGroup({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-hairline py-5">
      <button onClick={() => setOpen((v) => !v)} className="flex w-full items-center justify-between">
        <span className="text-[0.68rem] uppercase tracking-luxe text-cream/80">{title}</span>
        <ChevronDown size={15} className={cn('text-muted transition-transform', open && 'rotate-180')} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="mt-4 space-y-2.5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Checkbox({ label, sub, checked, onChange }) {
  return (
    <button onClick={onChange} className="group flex w-full items-center gap-3 text-left">
      <span className={cn('grid h-4 w-4 shrink-0 place-items-center border transition-colors', checked ? 'border-gold-400 bg-gold-500/20' : 'border-hairline group-hover:border-muted')}>
        {checked && <Check size={11} className="text-gold-200" />}
      </span>
      <span className={cn('flex-1 text-sm transition-colors', checked ? 'text-cream' : 'text-muted group-hover:text-cream/90')}>{label}</span>
      {sub && <span className="text-[0.62rem] uppercase tracking-wide text-muted/60">{sub}</span>}
    </button>
  );
}

export default function WatchesBrowser({ initialCollection = null, lockCollection = false }) {
  const [sel, setSel] = useState({
    collection: initialCollection ? [initialCollection] : [],
    material: [],
    complication: [],
    category: [],
  });
  const [maxPrice, setMaxPrice] = useState(priceRange.max);
  const [sort, setSort] = useState('featured');
  const [page, setPage] = useState(1);
  const [mobileFilters, setMobileFilters] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);

  const toggle = (group, value) => {
    setSel((s) => {
      const has = s[group].includes(value);
      return { ...s, [group]: has ? s[group].filter((v) => v !== value) : [...s[group], value] };
    });
    setPage(1);
  };

  const clearAll = () => {
    setSel({ collection: lockCollection ? [initialCollection] : [], material: [], complication: [], category: [] });
    setMaxPrice(priceRange.max);
    setPage(1);
  };

  const filtered = useMemo(() => {
    let list = ALL.filter((p) => {
      if (sel.collection.length && !sel.collection.includes(p.collection)) return false;
      if (sel.material.length && !sel.material.includes(p.caseMetal)) return false;
      if (sel.complication.length && !sel.complication.includes(p.complication)) return false;
      if (sel.category.length && !sel.category.includes(p.category)) return false;
      if (p.price > maxPrice) return false;
      return true;
    });
    switch (sort) {
      case 'price-asc': list = [...list].sort((a, b) => a.price - b.price); break;
      case 'price-desc': list = [...list].sort((a, b) => b.price - a.price); break;
      case 'rating': list = [...list].sort((a, b) => b.rating - a.rating); break;
      case 'newest': list = [...list].sort((a, b) => (b.badge === 'New' ? 1 : 0) - (a.badge === 'New' ? 1 : 0)); break;
      default: break;
    }
    return list;
  }, [sel, maxPrice, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const shown = filtered.slice(0, current * PAGE_SIZE);

  const activeCount =
    (lockCollection ? 0 : sel.collection.length) + sel.material.length + sel.complication.length + sel.category.length + (maxPrice < priceRange.max ? 1 : 0);

  const Filters = () => (
    <div>
      {!lockCollection && (
        <FilterGroup title="Collection">
          {collections.map((c) => (
            <Checkbox key={c.id} label={c.name} sub={c.subtitle} checked={sel.collection.includes(c.id)} onChange={() => toggle('collection', c.id)} />
          ))}
        </FilterGroup>
      )}
      <FilterGroup title="Complication">
        {complications.map((c) => (
          <Checkbox key={c.key} label={c.name} checked={sel.complication.includes(c.key)} onChange={() => toggle('complication', c.key)} />
        ))}
      </FilterGroup>
      <FilterGroup title="Case Material">
        {materials.map((m) => (
          <Checkbox key={m.key} label={m.name} checked={sel.material.includes(m.key)} onChange={() => toggle('material', m.key)} />
        ))}
      </FilterGroup>
      <FilterGroup title="Category">
        {categories.map((c) => (
          <Checkbox key={c} label={c} checked={sel.category.includes(c)} onChange={() => toggle('category', c)} />
        ))}
      </FilterGroup>
      <FilterGroup title="Maximum Price">
        <div className="pt-1">
          <input
            type="range"
            min={priceRange.min}
            max={priceRange.max}
            step={1000}
            value={maxPrice}
            onChange={(e) => { setMaxPrice(Number(e.target.value)); setPage(1); }}
            className="w-full accent-gold-500"
          />
          <div className="mt-3 flex items-center justify-between text-xs text-muted">
            <span>{formatPrice(priceRange.min)}</span>
            <span className="text-gold-200">Up to {formatPrice(maxPrice)}</span>
          </div>
        </div>
      </FilterGroup>
    </div>
  );

  return (
    <section className="py-14">
      <div className="container-luxe">
        <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
          {/* desktop sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-32">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-[0.7rem] uppercase tracking-luxe text-cream"><SlidersHorizontal size={14} className="text-gold-300" /> Refine</h2>
                {activeCount > 0 && (
                  <button onClick={clearAll} className="text-[0.64rem] uppercase tracking-wide text-muted hover:text-gold-200">Clear ({activeCount})</button>
                )}
              </div>
              <div className="mt-2">
                <Filters />
              </div>
            </div>
          </aside>

          {/* main */}
          <div>
            {/* toolbar */}
            <div className="flex items-center justify-between gap-4 border-b border-hairline pb-5">
              <p className="text-sm text-muted">
                <span className="text-cream">{filtered.length}</span> timepiece{filtered.length !== 1 ? 's' : ''}
              </p>
              <div className="flex items-center gap-3">
                <button onClick={() => setMobileFilters(true)} className="flex items-center gap-2 border border-hairline px-4 py-2.5 text-[0.68rem] uppercase tracking-wide2 text-cream lg:hidden">
                  <SlidersHorizontal size={13} /> Filters {activeCount > 0 && `(${activeCount})`}
                </button>
                <div className="relative">
                  <button onClick={() => setSortOpen((v) => !v)} className="flex items-center gap-2 border border-hairline px-4 py-2.5 text-[0.68rem] uppercase tracking-wide2 text-cream">
                    {SORTS.find((s) => s.key === sort)?.label}
                    <ChevronDown size={13} className={cn('transition-transform', sortOpen && 'rotate-180')} />
                  </button>
                  <AnimatePresence>
                    {sortOpen && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setSortOpen(false)} />
                        <motion.div
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          className="absolute right-0 top-full z-20 mt-2 w-56 border border-hairline bg-ink-900 py-2 shadow-lift"
                        >
                          {SORTS.map((s) => (
                            <button
                              key={s.key}
                              onClick={() => { setSort(s.key); setSortOpen(false); }}
                              className={cn('flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors hover:bg-surface', sort === s.key ? 'text-gold-200' : 'text-muted')}
                            >
                              {s.label}
                              {sort === s.key && <Check size={13} />}
                            </button>
                          ))}
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* active chips */}
            {activeCount > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {[...(lockCollection ? [] : sel.collection.map((v) => ({ group: 'collection', v, label: collections.find((c) => c.id === v)?.name }))),
                  ...sel.complication.map((v) => ({ group: 'complication', v, label: complications.find((c) => c.key === v)?.name })),
                  ...sel.material.map((v) => ({ group: 'material', v, label: materials.find((c) => c.key === v)?.name })),
                  ...sel.category.map((v) => ({ group: 'category', v, label: v }))].map((chip) => (
                  <button key={chip.group + chip.v} onClick={() => toggle(chip.group, chip.v)} className="flex items-center gap-2 border border-gold-500/30 bg-gold-500/5 px-3 py-1.5 text-xs text-gold-100">
                    {chip.label} <X size={12} />
                  </button>
                ))}
              </div>
            )}

            {/* grid */}
            {shown.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-28 text-center">
                <p className="font-serif text-3xl font-light text-cream">No timepieces match your refinement.</p>
                <p className="mt-3 text-sm text-muted">Adjust your filters to explore the full collection.</p>
                <button onClick={clearAll} className="btn-outline mt-8">Clear all filters</button>
              </div>
            ) : (
              <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {shown.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            )}

            {/* load more / pagination */}
            {current < totalPages && (
              <div className="mt-16 flex flex-col items-center gap-5">
                <div className="h-px w-full max-w-xs bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
                <button onClick={() => setPage(current + 1)} className="btn-outline">
                  Reveal More · {filtered.length - shown.length} remaining
                </button>
                <div className="flex items-center gap-2">
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i + 1)}
                      className={cn('h-1.5 rounded-full transition-all', i + 1 <= current ? 'w-6 bg-gold-gradient' : 'w-1.5 bg-muted/40')}
                      aria-label={`Page ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* mobile filter drawer */}
      <AnimatePresence>
        {mobileFilters && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileFilters(false)} className="fixed inset-0 z-[80] bg-ink/70 backdrop-blur-sm lg:hidden" />
            <motion.aside
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
              className="fixed inset-y-0 left-0 z-[90] flex w-[88%] max-w-sm flex-col bg-ink-950 lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-hairline px-6 py-5">
                <h2 className="flex items-center gap-2 text-sm uppercase tracking-luxe text-cream"><SlidersHorizontal size={15} className="text-gold-300" /> Refine</h2>
                <button onClick={() => setMobileFilters(false)} aria-label="Close"><X size={22} className="text-muted" /></button>
              </div>
              <div className="flex-1 overflow-y-auto px-6 no-scrollbar"><Filters /></div>
              <div className="grid grid-cols-2 gap-3 border-t border-hairline p-5">
                <button onClick={clearAll} className="btn-outline">Clear</button>
                <button onClick={() => setMobileFilters(false)} className="btn-gold">Show {filtered.length}</button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
