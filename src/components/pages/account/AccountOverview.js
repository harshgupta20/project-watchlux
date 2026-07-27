'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Package, Heart, ShieldCheck, ArrowUpRight, Bell, ChevronRight, Wrench } from 'lucide-react';
import AccountShell from '@/components/account/AccountShell';
import WatchVisual from '@/components/product/WatchVisual';
import { useStore } from '@/context/StoreContext';
import { orders, notifications, account } from '@/data/account';
import { getProduct } from '@/data/products';
import { formatPrice, cn } from '@/lib/utils';

export default function AccountOverview() {
  const { wishlist } = useStore();
  const active = orders.filter((o) => o.status !== 'Delivered');
  const latest = orders[orders.length - 1];
  const latestProduct = getProduct(latest.items[0].slug);

  const stats = [
    { Icon: Package, label: 'Active orders', value: active.length, href: '/account/orders' },
    { Icon: Heart, label: 'Wishlist', value: wishlist.length, href: '/wishlist' },
    { Icon: ShieldCheck, label: 'Under warranty', value: orders.length, href: '/account/orders' },
  ];

  return (
    <AccountShell title={`Welcome back, ${account.firstName}.`} description="Here is what is happening across your maison account.">
      {/* stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <Link href={s.href} className="group flex items-center justify-between border border-hairline bg-gradient-to-b from-surface to-ink p-6 transition-colors hover:border-gold-500/30">
              <div>
                <s.Icon size={20} className="text-gold-400" />
                <p className="mt-4 font-serif text-4xl font-light text-cream">{s.value}</p>
                <p className="mt-1 text-[0.62rem] uppercase tracking-luxe text-muted">{s.label}</p>
              </div>
              <ArrowUpRight size={18} className="text-muted transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gold-300" />
            </Link>
          </motion.div>
        ))}
      </div>

      {/* latest order */}
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="border border-hairline">
          <div className="flex items-center justify-between border-b border-hairline p-6">
            <h3 className="font-serif text-xl font-light text-cream">Latest order</h3>
            <Link href="/account/orders" className="text-[0.66rem] uppercase tracking-wide2 text-gold-300 hover:text-gold-100">All orders</Link>
          </div>
          <div className="flex items-center gap-5 p-6">
            <div className="h-24 w-20 shrink-0 border border-hairline bg-surface">
              <WatchVisual product={latestProduct} className="h-full w-full p-1" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <span className={cn('text-[0.6rem] uppercase tracking-luxe', latest.status === 'Delivered' ? 'text-emerald-300' : 'text-gold-200')}>{latest.status}</span>
                <span className="text-[0.6rem] text-muted">· {latest.id}</span>
              </div>
              <p className="mt-1 font-serif text-2xl font-light text-cream">{latestProduct.name}</p>
              <p className="text-xs text-muted">{latest.items[0].strap}</p>
            </div>
            <div className="text-right">
              <p className="font-serif text-lg font-light text-cream">{formatPrice(latest.total)}</p>
              <Link href="/track-order" className="mt-2 inline-flex items-center gap-1 text-[0.66rem] uppercase tracking-wide2 text-gold-300 hover:text-gold-100">Track <ChevronRight size={12} /></Link>
            </div>
          </div>
          {/* mini progress */}
          <div className="border-t border-hairline p-6">
            <div className="flex items-center gap-2">
              {latest.timeline.map((t, i) => (
                <div key={i} className="flex flex-1 items-center gap-2">
                  <span className={cn('h-2 w-2 rounded-full', t.done ? 'bg-gold-gradient' : 'bg-surface-raised')} />
                  {i < latest.timeline.length - 1 && <span className={cn('h-px flex-1', t.done ? 'bg-gold-500/40' : 'bg-hairline')} />}
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted">{latest.timeline.find((t) => !t.done)?.label || 'Delivered'} · {latest.timeline.find((t) => !t.done)?.date || 'Complete'}</p>
          </div>
        </div>

        {/* notifications */}
        <div className="border border-hairline">
          <div className="flex items-center gap-2 border-b border-hairline p-6">
            <Bell size={16} className="text-gold-400" />
            <h3 className="font-serif text-xl font-light text-cream">Notifications</h3>
          </div>
          <div className="divide-y divide-hairline">
            {notifications.slice(0, 4).map((n) => (
              <div key={n.id} className="flex items-start gap-3 p-5">
                <span className={cn('mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full', n.unread ? 'bg-gold-gradient' : 'bg-muted/30')} />
                <div>
                  <p className={cn('text-sm leading-snug', n.unread ? 'text-cream' : 'text-muted')}>{n.title}</p>
                  <p className="mt-1 text-[0.62rem] uppercase tracking-wide text-muted/60">{n.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* service reminder */}
      <div className="mt-6 flex flex-col items-start justify-between gap-4 border border-gold-500/20 bg-gold-500/5 p-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <Wrench size={20} className="text-gold-300" />
          <div>
            <p className="text-sm text-cream">Your Celestial Moonphase is due for service in 6 months.</p>
            <p className="text-xs text-muted">Complimentary for Cercle Privé members. We recommend a service every 5 years.</p>
          </div>
        </div>
        <Link href="/about#contact" className="btn-outline shrink-0">Book service</Link>
      </div>
    </AccountShell>
  );
}
