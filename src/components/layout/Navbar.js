'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Heart, ShoppingBag, User, Menu } from 'lucide-react';
import Logo from './Logo';
import MegaMenu from './MegaMenu';
import MobileMenu from './MobileMenu';
import { useStore } from '@/context/StoreContext';
import { nav } from '@/data/site';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(null); // 'collections' | 'discover' | null
  const { cartCount, wishlist, setCartOpen, setSearchOpen, menuOpen, setMenuOpen } = useStore();

  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solid = scrolled || !isHome || openMenu;

  return (
    <>
      <header
        onMouseLeave={() => setOpenMenu(null)}
        className={cn(
          'fixed inset-x-0 top-9 z-40 transition-all duration-500 ease-luxe',
          solid ? 'glass-dark' : 'bg-transparent'
        )}
      >
        <nav className="container-luxe">
          <div className="flex h-[72px] items-center justify-between">
            {/* left: mobile toggle + desktop links */}
            <div className="flex items-center gap-8">
              <button
                className="lg:hidden"
                aria-label="Open menu"
                onClick={() => setMenuOpen(true)}
              >
                <Menu size={22} className="text-cream" />
              </button>
              <div className="hidden items-center gap-8 lg:flex">
                <button
                  onMouseEnter={() => setOpenMenu('collections')}
                  className={cn('link-underline py-2 text-[0.72rem] uppercase tracking-wide2 transition-colors', openMenu === 'collections' ? 'text-gold-200' : 'text-cream/85 hover:text-cream')}
                >
                  Collections
                </button>
                <Link href="/watches" className="link-underline py-2 text-[0.72rem] uppercase tracking-wide2 text-cream/85 transition-colors hover:text-cream">
                  All Watches
                </Link>
                <button
                  onMouseEnter={() => setOpenMenu('discover')}
                  className={cn('link-underline py-2 text-[0.72rem] uppercase tracking-wide2 transition-colors', openMenu === 'discover' ? 'text-gold-200' : 'text-cream/85 hover:text-cream')}
                >
                  Discover
                </button>
              </div>
            </div>

            {/* center logo */}
            <div className="absolute left-1/2 -translate-x-1/2">
              <Logo mark={false} />
            </div>

            {/* right: actions */}
            <div className="flex items-center gap-5">
              <button aria-label="Search" onClick={() => setSearchOpen(true)} className="text-cream/85 transition-colors hover:text-gold-200">
                <Search size={19} />
              </button>
              <Link href="/wishlist" aria-label="Wishlist" className="relative hidden text-cream/85 transition-colors hover:text-gold-200 sm:block">
                <Heart size={19} />
                {wishlist.length > 0 && (
                  <span className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-gold-gradient text-[0.55rem] font-semibold text-ink">
                    {wishlist.length}
                  </span>
                )}
              </Link>
              <Link href="/account" aria-label="Account" className="hidden text-cream/85 transition-colors hover:text-gold-200 sm:block">
                <User size={19} />
              </Link>
              <button aria-label="Cart" onClick={() => setCartOpen(true)} className="relative text-cream/85 transition-colors hover:text-gold-200">
                <ShoppingBag size={19} />
                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.span
                      key={cartCount}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-gold-gradient text-[0.55rem] font-semibold text-ink"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </nav>

        {/* Mega menu panels */}
        <AnimatePresence>
          {openMenu && <MegaMenu type={openMenu} onNavigate={() => setOpenMenu(null)} />}
        </AnimatePresence>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
