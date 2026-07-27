'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronDown, User, Heart, Package } from 'lucide-react';
import Logo from './Logo';
import { nav, site } from '@/data/site';
import { collections } from '@/data/collections';

export default function MobileMenu({ open, onClose }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-ink/70 backdrop-blur-sm lg:hidden"
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
            className="fixed inset-y-0 left-0 z-[70] flex w-[88%] max-w-sm flex-col border-r border-hairline bg-ink-950 lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-hairline px-6 py-5">
              <Logo mark={false} onClick={onClose} />
              <button onClick={onClose} aria-label="Close menu" className="text-muted hover:text-cream">
                <X size={22} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 no-scrollbar">
              <button
                onClick={() => setExpanded((v) => !v)}
                className="flex w-full items-center justify-between py-3 font-serif text-3xl font-light text-cream"
              >
                Collections
                <ChevronDown size={20} className={`text-gold-300 transition-transform ${expanded ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-1 border-l border-hairline pl-4">
                      {collections.map((c) => (
                        <Link key={c.id} href={`/collections/${c.id}`} onClick={onClose} className="flex items-baseline justify-between py-2.5">
                          <span className="text-lg text-cream/90">{c.name}</span>
                          <span className="text-[0.6rem] uppercase tracking-luxe text-muted">{c.subtitle}</span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <Link href="/watches" onClick={onClose} className="block border-t border-hairline py-4 font-serif text-3xl font-light text-cream">All Watches</Link>
              {nav.discover.map((d) => (
                <Link key={d.href} href={d.href} onClick={onClose} className="block border-t border-hairline py-4 font-serif text-3xl font-light text-cream">
                  {d.name}
                </Link>
              ))}
            </div>

            <div className="border-t border-hairline px-6 py-5">
              <div className="grid grid-cols-3 gap-3">
                <Link href="/account" onClick={onClose} className="flex flex-col items-center gap-2 border border-hairline py-4 text-muted hover:text-cream">
                  <User size={18} /> <span className="text-[0.6rem] uppercase tracking-wide2">Account</span>
                </Link>
                <Link href="/wishlist" onClick={onClose} className="flex flex-col items-center gap-2 border border-hairline py-4 text-muted hover:text-cream">
                  <Heart size={18} /> <span className="text-[0.6rem] uppercase tracking-wide2">Wishlist</span>
                </Link>
                <Link href="/track-order" onClick={onClose} className="flex flex-col items-center gap-2 border border-hairline py-4 text-muted hover:text-cream">
                  <Package size={18} /> <span className="text-[0.6rem] uppercase tracking-wide2">Track</span>
                </Link>
              </div>
              <p className="mt-5 text-center text-[0.62rem] uppercase tracking-luxe text-muted/70">{site.city} · Est. {site.founded}</p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
