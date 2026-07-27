'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, Package, Truck, Home, Mail, ArrowRight, FileText } from 'lucide-react';
import WatchVisual from '@/components/product/WatchVisual';
import { getProduct } from '@/data/products';
import { formatPrice } from '@/lib/utils';

// A representative confirmed order
const order = {
  id: 'AET-2026-05310',
  email: 'a.whitmore@example.com',
  eta: 'July 28 – 30, 2026',
  items: [{ slug: 'celestial-moonphase', strap: 'Midnight Alligator' }],
};

const timeline = [
  { Icon: Check, label: 'Order confirmed', date: 'Today', done: true },
  { Icon: Package, label: 'Final inspection & engraving', date: 'Within 2 days', done: false },
  { Icon: Truck, label: 'Dispatched from Geneva', date: 'Jul 26', done: false },
  { Icon: Home, label: 'Delivered', date: order.eta, done: false },
];

export default function OrderSuccessContent() {
  const product = getProduct(order.items[0].slug);

  return (
    <section className="relative overflow-hidden py-20">
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[50rem] -translate-x-1/2 rounded-full bg-gold-500/10 blur-[120px]" />
      {/* subtle floating sparks */}
      {[...Array(12)].map((_, i) => (
        <motion.span
          key={i}
          className="pointer-events-none absolute h-1 w-1 rounded-full bg-gold-300/60"
          style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 60}%` }}
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: [0, 1, 0], y: [-10, -40] }}
          transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
        />
      ))}

      <div className="container-luxe relative">
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 160, damping: 12 }}
            className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gold-gradient"
          >
            <Check size={34} className="text-ink" strokeWidth={2.5} />
          </motion.div>

          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="eyebrow mt-8 justify-center">Thank you, Alexander</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-4 font-serif text-4xl font-light text-cream sm:text-6xl">
            Your order is confirmed.
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-5 text-pretty leading-relaxed text-muted">
            A confirmation has been sent to <span className="text-cream">{order.email}</span>. Your timepiece now enters final inspection, where it will be engraved, numbered, and recorded in the maison ledger before it travels to you.
          </motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-3 text-sm text-gold-200">
            Order {order.id}
          </motion.p>
        </div>

        {/* order card + timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="mx-auto mt-14 max-w-3xl border border-hairline bg-surface/40"
        >
          <div className="flex items-center gap-5 border-b border-hairline p-6">
            <div className="h-24 w-20 shrink-0 border border-hairline bg-surface">
              <WatchVisual product={product} className="h-full w-full p-1" />
            </div>
            <div className="flex-1">
              <p className="font-serif text-2xl font-light text-cream">{product.name}</p>
              <p className="text-xs text-muted">{order.items[0].strap} · {product.reference}</p>
            </div>
            <p className="font-serif text-xl font-light text-cream">{formatPrice(product.price)}</p>
          </div>

          {/* timeline */}
          <div className="p-6">
            <p className="text-[0.62rem] uppercase tracking-luxe text-muted">Estimated journey</p>
            <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {timeline.map((t, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 + i * 0.1 }} className="relative text-center">
                  <div className={`mx-auto grid h-11 w-11 place-items-center rounded-full border ${t.done ? 'border-gold-500 bg-gold-gradient text-ink' : 'border-hairline text-muted'}`}>
                    <t.Icon size={16} />
                  </div>
                  <p className={`mt-3 text-xs ${t.done ? 'text-cream' : 'text-muted'}`}>{t.label}</p>
                  <p className="mt-1 text-[0.6rem] uppercase tracking-wide text-muted/70">{t.date}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* actions */}
        <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/track-order" className="btn-gold group">Track Your Order <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></Link>
          <Link href="/account/orders" className="btn-outline"><FileText size={14} /> View in My Account</Link>
          <Link href="/watches" className="btn-ghost">Continue Exploring</Link>
        </div>

        <p className="mx-auto mt-10 max-w-md text-center text-[0.7rem] leading-relaxed text-muted/70">
          <Mail size={12} className="mr-1 inline text-gold-400" /> A dedicated concierge will be in touch within one business day to arrange delivery and answer any questions.
        </p>
      </div>
    </section>
  );
}
