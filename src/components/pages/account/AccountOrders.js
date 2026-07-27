'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Check, Clock, Download, RotateCcw, Package } from 'lucide-react';
import AccountShell from '@/components/account/AccountShell';
import WatchVisual from '@/components/product/WatchVisual';
import { orders } from '@/data/account';
import { getProduct } from '@/data/products';
import { formatPrice, cn } from '@/lib/utils';

const statusStyle = {
  Delivered: 'text-emerald-300 border-emerald-400/30 bg-emerald-400/5',
  'In transit': 'text-gold-200 border-gold-500/30 bg-gold-500/5',
  'In production': 'text-blue-300 border-blue-400/30 bg-blue-400/5',
};

export default function AccountOrders() {
  const [open, setOpen] = useState(orders[orders.length - 1]?.id);

  return (
    <AccountShell title="Orders" description="Your acquisitions, their journey, and their service history.">
      <div className="space-y-4">
        {orders.map((order, idx) => {
          const isOpen = open === order.id;
          const product = getProduct(order.items[0].slug);
          return (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06 }}
              className="border border-hairline"
            >
              <button onClick={() => setOpen(isOpen ? null : order.id)} className="flex w-full items-center gap-5 p-5 text-left">
                <div className="h-16 w-14 shrink-0 border border-hairline bg-surface">
                  <WatchVisual product={product} className="h-full w-full p-1" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-[0.62rem] uppercase tracking-luxe text-muted">{order.id}</span>
                    <span className={cn('border px-2.5 py-0.5 text-[0.58rem] uppercase tracking-wide2', statusStyle[order.status])}>{order.status}</span>
                  </div>
                  <p className="mt-1 font-serif text-xl font-light text-cream">{order.items.map((i) => i.name).join(', ')}</p>
                  <p className="text-xs text-muted">Placed {new Date(order.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                </div>
                <div className="hidden text-right sm:block">
                  <p className="font-serif text-lg font-light text-cream">{formatPrice(order.total)}</p>
                </div>
                <ChevronDown size={18} className={cn('text-muted transition-transform', isOpen && 'rotate-180')} />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-hairline">
                    <div className="grid gap-8 p-6 lg:grid-cols-2">
                      {/* items */}
                      <div>
                        <p className="text-[0.62rem] uppercase tracking-luxe text-muted">Items</p>
                        <div className="mt-4 space-y-4">
                          {order.items.map((item, i) => {
                            const p = getProduct(item.slug);
                            return (
                              <div key={i} className="flex items-center gap-4">
                                <div className="h-16 w-14 shrink-0 border border-hairline bg-surface"><WatchVisual product={p} className="h-full w-full p-1" /></div>
                                <div className="flex-1">
                                  <Link href={`/watches/${item.slug}`} className="font-serif text-lg font-light text-cream hover:text-gold-100">{item.name}</Link>
                                  <p className="text-xs text-muted">{item.strap} · Qty {item.qty}</p>
                                </div>
                                <p className="text-sm text-cream">{formatPrice(item.price)}</p>
                              </div>
                            );
                          })}
                        </div>
                        <div className="mt-5 flex flex-wrap gap-2">
                          <button className="btn-outline px-4 py-2.5 text-[0.62rem]"><Download size={12} /> Invoice</button>
                          <Link href="/track-order" className="btn-outline px-4 py-2.5 text-[0.62rem]"><Package size={12} /> Track</Link>
                          {order.status === 'Delivered' && <button className="btn-outline px-4 py-2.5 text-[0.62rem]"><RotateCcw size={12} /> Return</button>}
                        </div>
                      </div>

                      {/* timeline */}
                      <div>
                        <p className="text-[0.62rem] uppercase tracking-luxe text-muted">Journey</p>
                        <div className="mt-4">
                          {order.timeline.map((t, i) => {
                            const isLast = i === order.timeline.length - 1;
                            return (
                              <div key={i} className="flex gap-4">
                                <div className="flex flex-col items-center">
                                  <div className={cn('grid h-7 w-7 place-items-center rounded-full border', t.done ? 'border-gold-500 bg-gold-gradient text-ink' : 'border-hairline text-muted')}>
                                    {t.done ? <Check size={12} /> : <Clock size={11} />}
                                  </div>
                                  {!isLast && <div className={cn('h-8 w-px', t.done ? 'bg-gold-500/40' : 'bg-hairline')} />}
                                </div>
                                <div className="pb-1">
                                  <p className={cn('text-sm', t.done ? 'text-cream' : 'text-muted')}>{t.label}</p>
                                  <p className="text-[0.62rem] uppercase tracking-wide text-muted/70">{t.date}</p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </AccountShell>
  );
}
