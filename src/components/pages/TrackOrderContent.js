'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Package, Check, MapPin, Clock, ArrowRight } from 'lucide-react';
import WatchVisual from '@/components/product/WatchVisual';
import { orders } from '@/data/account';
import { getProduct } from '@/data/products';
import { formatPrice, cn } from '@/lib/utils';

export default function TrackOrderContent() {
  const [id, setId] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const track = (e) => {
    e.preventDefault();
    const found = orders.find((o) => o.id.toLowerCase() === id.trim().toLowerCase());
    if (found) { setResult(found); setError(''); }
    else { setError('No order found with that reference. Please check and try again.'); setResult(null); }
  };

  const statusColor = { Delivered: 'text-emerald-300', 'In transit': 'text-gold-200', 'In production': 'text-blue-300' };

  return (
    <section className="py-16">
      <div className="container-luxe max-w-3xl">
        <form onSubmit={track} className="border border-hairline bg-surface/40 p-7">
          <label className="text-[0.62rem] uppercase tracking-wide2 text-muted">Order reference</label>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row">
            <input value={id} onChange={(e) => setId(e.target.value)} placeholder="e.g. AET-2026-04871" className="field-box flex-1" />
            <button type="submit" className="btn-gold px-8"><Search size={15} /> Track</button>
          </div>
          {error && <p className="mt-3 text-xs text-[#e08a7a]">{error}</p>}
          <p className="mt-4 text-[0.68rem] text-muted/70">
            Try{' '}
            {orders.map((o, i) => (
              <span key={o.id}>
                <button type="button" onClick={() => setId(o.id)} className="text-gold-300 underline">{o.id}</button>
                {i < orders.length - 1 ? ', ' : ''}
              </span>
            ))}
          </p>
        </form>

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-8 border border-hairline"
            >
              {/* header */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline p-6">
                <div>
                  <p className="text-[0.62rem] uppercase tracking-luxe text-muted">Order {result.id}</p>
                  <p className="mt-1 font-serif text-2xl font-light text-cream">{result.items[0].name}</p>
                </div>
                <span className={cn('flex items-center gap-2 border border-hairline px-4 py-2 text-[0.66rem] uppercase tracking-wide2', statusColor[result.status])}>
                  <span className="h-1.5 w-1.5 rounded-full bg-current" /> {result.status}
                </span>
              </div>

              {/* item */}
              <div className="flex items-center gap-4 border-b border-hairline p-6">
                <div className="h-20 w-16 shrink-0 border border-hairline bg-surface">
                  <WatchVisual product={getProduct(result.items[0].slug)} className="h-full w-full p-1" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-cream">{result.items[0].name}</p>
                  <p className="text-xs text-muted">{result.items[0].strap}</p>
                </div>
                <p className="font-serif text-lg font-light text-cream">{formatPrice(result.total)}</p>
              </div>

              {/* timeline */}
              <div className="p-6">
                <p className="flex items-center gap-2 text-[0.62rem] uppercase tracking-luxe text-muted"><MapPin size={12} className="text-gold-400" /> Journey from Geneva</p>
                <div className="mt-6 space-y-0">
                  {result.timeline.map((t, i) => {
                    const isLast = i === result.timeline.length - 1;
                    return (
                      <div key={i} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className={cn('grid h-8 w-8 place-items-center rounded-full border', t.done ? 'border-gold-500 bg-gold-gradient text-ink' : 'border-hairline text-muted')}>
                            {t.done ? <Check size={14} /> : <Clock size={13} />}
                          </div>
                          {!isLast && <div className={cn('h-10 w-px', t.done ? 'bg-gold-500/40' : 'bg-hairline')} />}
                        </div>
                        <div className={cn('pb-2', isLast && 'pb-0')}>
                          <p className={cn('text-sm', t.done ? 'text-cream' : 'text-muted')}>{t.label}</p>
                          <p className="text-[0.66rem] uppercase tracking-wide text-muted/70">{t.date}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-hairline p-6">
                <p className="text-xs text-muted">Questions about this order?</p>
                <Link href="/about#contact" className="inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-wide2 text-gold-200 hover:text-gold-100">Contact concierge <ArrowRight size={13} /></Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!result && (
          <div className="mt-10 flex items-center justify-center gap-3 text-center text-sm text-muted">
            <Package size={18} className="text-gold-400" />
            <p>Order references are included in your confirmation email and in <Link href="/account/orders" className="text-gold-300 underline">My Orders</Link>.</p>
          </div>
        )}
      </div>
    </section>
  );
}
