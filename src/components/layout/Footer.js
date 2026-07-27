'use client';

import Link from 'next/link';
import { Instagram, Facebook, Youtube, Linkedin, MapPin, Phone, Mail } from 'lucide-react';
import Logo from './Logo';
import Newsletter from '@/components/commerce/Newsletter';
import { site } from '@/data/site';
import { collections } from '@/data/collections';

const cols = [
  {
    title: 'Collections',
    links: collections.map((c) => ({ label: c.name, href: `/collections/${c.id}` })),
  },
  {
    title: 'The Maison',
    links: [
      { label: 'Our Story', href: '/about' },
      { label: 'Craftsmanship', href: '/craftsmanship' },
      { label: 'The Journal', href: '/journal' },
      { label: 'Awards & Press', href: '/about#awards' },
    ],
  },
  {
    title: 'Client Care',
    links: [
      { label: 'Track an Order', href: '/track-order' },
      { label: 'Shipping & Returns', href: '/track-order' },
      { label: 'Warranty & Service', href: '/craftsmanship' },
      { label: 'My Account', href: '/account' },
      { label: 'Contact Concierge', href: '/about#contact' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-hairline bg-ink-950">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-gold-500/5 blur-[120px]" />
      <div className="container-luxe relative">
        {/* Top: newsletter */}
        <div className="grid gap-12 border-b border-hairline py-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="eyebrow">The Maison Letter</p>
            <h3 className="mt-5 max-w-md font-serif text-4xl font-light leading-[1.1] text-cream sm:text-5xl">
              Join the <span className="text-gold-gradient">Cercle Privé</span>.
            </h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              An invitation to previews before release, private appointments, and stories from the atelier — reserved for our closest clients.
            </p>
          </div>
          <div className="flex items-end">
            <div className="w-full max-w-md">
              <Newsletter />
            </div>
          </div>
        </div>

        {/* Middle: link columns */}
        <div className="grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted">
              A maison of haute horlogerie, family-held since {site.founded}. Mechanical timepieces conceived, engineered, and finished by hand.
            </p>
            <div className="mt-8 space-y-3 text-sm text-muted">
              <p className="flex items-center gap-3"><MapPin size={15} className="text-gold-400" /> {site.address}</p>
              <p className="flex items-center gap-3"><Phone size={15} className="text-gold-400" /> {site.phone}</p>
              <p className="flex items-center gap-3"><Mail size={15} className="text-gold-400" /> {site.email}</p>
            </div>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="text-[0.68rem] uppercase tracking-luxe text-cream/60">{col.title}</h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="link-underline text-sm text-muted transition-colors hover:text-cream">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-6 border-t border-hairline py-8 md:flex-row">
          <p className="order-2 text-center text-[0.68rem] tracking-wide text-muted/70 md:order-1">
            © {new Date().getFullYear()} {site.name} Manufacture SA, {site.city}. All rights reserved. · Crafted for Generations.
          </p>
          <div className="order-1 flex items-center gap-5 md:order-2">
            {[
              { Icon: Instagram, href: site.social.instagram },
              { Icon: Facebook, href: site.social.facebook },
              { Icon: Youtube, href: site.social.youtube },
              { Icon: Linkedin, href: site.social.linkedin },
            ].map(({ Icon, href }, i) => (
              <a key={i} href={href} target="_blank" rel="noreferrer" className="text-muted transition-colors hover:text-gold-200" aria-label="Social link">
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
