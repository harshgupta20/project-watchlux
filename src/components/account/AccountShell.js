'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { LayoutGrid, Package, MapPin, User, Bell, CreditCard, LogOut, ChevronRight } from 'lucide-react';
import { account, notifications } from '@/data/account';
import { cn } from '@/lib/utils';

const nav = [
  { href: '/account', label: 'Overview', Icon: LayoutGrid },
  { href: '/account/orders', label: 'Orders', Icon: Package },
  { href: '/account/addresses', label: 'Addresses', Icon: MapPin },
  { href: '/account/profile', label: 'Profile & Security', Icon: User },
];

export default function AccountShell({ title, description, children }) {
  const pathname = usePathname();
  const unread = notifications.filter((n) => n.unread).length;

  return (
    <div className="pb-24 pt-10">
      <div className="container-luxe">
        {/* header */}
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-5">
            <div className="relative grid h-16 w-16 place-items-center rounded-full bg-gold-gradient font-serif text-2xl text-ink">
              {account.initials}
            </div>
            <div>
              <p className="text-[0.62rem] uppercase tracking-luxe text-gold-300/80">{account.tier} · Member since {account.memberSince}</p>
              <h1 className="mt-1 font-serif text-3xl font-light text-cream sm:text-4xl">{account.name}</h1>
              <p className="text-sm text-muted">{account.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative grid h-11 w-11 place-items-center border border-hairline text-muted transition-colors hover:text-cream">
              <Bell size={17} />
              {unread > 0 && <span className="absolute -right-1.5 -top-1.5 grid h-4 w-4 place-items-center rounded-full bg-gold-gradient text-[0.55rem] font-semibold text-ink">{unread}</span>}
            </button>
            <Link href="/" className="btn-outline"><LogOut size={14} /> Sign out</Link>
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[240px_1fr]">
          {/* sidebar */}
          <aside>
            <nav className="lg:sticky lg:top-32">
              <div className="no-scrollbar flex gap-2 overflow-x-auto lg:flex-col lg:gap-1">
                {nav.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn('group flex shrink-0 items-center justify-between gap-3 border px-4 py-3 text-sm transition-colors lg:border-0 lg:border-l-2', active ? 'border-gold-500/50 bg-gold-500/5 text-gold-100 lg:border-l-gold-500 lg:bg-transparent' : 'border-hairline text-muted hover:text-cream lg:border-l-transparent')}
                    >
                      <span className="flex items-center gap-3"><item.Icon size={16} /> {item.label}</span>
                      <ChevronRight size={14} className={cn('hidden transition-transform lg:block', active ? 'text-gold-300' : 'text-transparent group-hover:text-muted')} />
                    </Link>
                  );
                })}
              </div>
              <div className="mt-8 hidden border border-hairline bg-surface/40 p-5 lg:block">
                <CreditCard size={18} className="text-gold-400" />
                <p className="mt-3 text-sm text-cream">Need assistance?</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">Your dedicated concierge is available for any request.</p>
                <Link href="/about#contact" className="mt-3 inline-block text-[0.66rem] uppercase tracking-wide2 text-gold-300 hover:text-gold-100">Contact concierge</Link>
              </div>
            </nav>
          </aside>

          {/* content */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            {(title || description) && (
              <div className="mb-8">
                {title && <h2 className="font-serif text-3xl font-light text-cream">{title}</h2>}
                {description && <p className="mt-2 text-sm text-muted">{description}</p>}
              </div>
            )}
            {children}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
