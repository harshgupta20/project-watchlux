'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X, ShoppingBag, ArrowRight } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import WatchVisual from '@/components/product/WatchVisual';
import Stars from '@/components/ui/Stars';
import Badge from '@/components/ui/Badge';
import RecentlyViewed from '@/components/product/RecentlyViewed';
import { useStore } from '@/context/StoreContext';
import { getProduct, STRAPS } from '@/data/products';
import { getCollection } from '@/data/collections';
import { formatPrice } from '@/lib/utils';

export default function WishlistContent() {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const items = wishlist.map(getProduct).filter(Boolean);

  return (
    <>
      <PageHeader
        eyebrow="Your Curated Selection"
        title="The Wishlist"
        description="Pieces you are considering. Take your time — the right watch waits."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Wishlist' }]}
      />

      <section className="py-16">
        <div className="container-luxe">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="grid h-20 w-20 place-items-center rounded-full border border-hairline">
                <Heart size={26} className="text-muted" />
              </div>
              <p className="mt-6 font-serif text-3xl font-light text-cream">Your wishlist is empty</p>
              <p className="mt-3 max-w-sm text-sm text-muted">Tap the heart on any timepiece to keep it here while you decide.</p>
              <Link href="/watches" className="btn-gold mt-8">Explore the Collection</Link>
            </div>
          ) : (
            <>
              <p className="mb-8 text-sm text-muted"><span className="text-cream">{items.length}</span> piece{items.length !== 1 ? 's' : ''} saved</p>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {items.map((p, i) => {
                    const collection = getCollection(p.collection);
                    return (
                      <motion.div
                        key={p.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.4, delay: (i % 3) * 0.05 }}
                        className="group relative overflow-hidden border border-hairline bg-gradient-to-b from-surface to-ink"
                      >
                        <button
                          onClick={() => toggleWishlist(p.slug)}
                          aria-label="Remove"
                          className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center border border-hairline bg-ink/40 text-muted backdrop-blur-md transition-colors hover:text-[#C0452F]"
                        >
                          <X size={15} />
                        </button>
                        {p.badge && <div className="absolute left-4 top-4 z-10"><Badge variant={p.badge}>{p.badge}</Badge></div>}

                        <Link href={`/watches/${p.slug}`} className="block">
                          <div className="relative aspect-square overflow-hidden">
                            <div className="absolute left-1/2 top-1/2 h-2/3 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/5 blur-3xl" />
                            <div className="absolute inset-0 flex items-center justify-center p-8 transition-transform duration-700 ease-luxe group-hover:scale-105">
                              <WatchVisual product={p} className="h-full w-full drop-shadow-xl" />
                            </div>
                          </div>
                        </Link>

                        <div className="border-t border-hairline p-5">
                          <div className="flex items-center justify-between">
                            <span className="text-[0.6rem] uppercase tracking-luxe text-gold-300/80">{collection?.name}</span>
                            <Stars rating={p.rating} size={12} />
                          </div>
                          <Link href={`/watches/${p.slug}`}>
                            <h3 className="mt-2 font-serif text-2xl font-light text-cream group-hover:text-gold-100">{p.name}</h3>
                          </Link>
                          <div className="mt-4 flex items-center justify-between">
                            <span className="text-lg font-light text-cream">{formatPrice(p.price)}</span>
                            <button
                              onClick={() => addToCart({ slug: p.slug, strap: p.straps[0] })}
                              className="flex items-center gap-2 border border-hairline px-4 py-2.5 text-[0.66rem] uppercase tracking-wide2 text-cream transition-colors hover:border-gold-500/50 hover:text-gold-200"
                            >
                              <ShoppingBag size={13} /> Add
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

              <div className="mt-14 flex justify-center">
                <Link href="/watches" className="btn-outline group">Continue Exploring <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></Link>
              </div>
            </>
          )}
        </div>
      </section>

      <RecentlyViewed eyebrow="Also Considered" title="Recently Viewed" />
    </>
  );
}
