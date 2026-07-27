'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, Eye, Scale, ArrowUpRight } from 'lucide-react';
import WatchVisual from './WatchVisual';
import Badge from '@/components/ui/Badge';
import Stars from '@/components/ui/Stars';
import { useStore } from '@/context/StoreContext';
import { getCollection } from '@/data/collections';
import { formatPrice, cn, discountPct } from '@/lib/utils';

export default function ProductCard({ product, index = 0, priority = false }) {
  const { toggleWishlist, isWishlisted, toggleCompare, isComparing, setQuickView } = useStore();
  const collection = getCollection(product.collection);
  const wished = isWishlisted(product.slug);
  const comparing = isComparing(product.slug);
  const off = discountPct(product.price, product.oldPrice);

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: (index % 4) * 0.08, ease: [0.19, 1, 0.22, 1] }}
      className="group relative"
    >
      <div className="relative overflow-hidden border border-hairline bg-gradient-to-b from-surface to-ink transition-all duration-700 ease-luxe group-hover:border-gold-500/30">
        {/* top row: badges + actions */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between p-4">
          <div className="flex flex-col gap-2">
            {product.badge && <Badge variant={product.badge}>{product.badge}</Badge>}
            {off > 0 && <Badge variant="Sale">−{off}%</Badge>}
          </div>
          <div className="pointer-events-auto flex flex-col gap-2">
            <button
              aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
              onClick={() => toggleWishlist(product.slug)}
              className={cn(
                'grid h-9 w-9 place-items-center border backdrop-blur-md transition-all duration-300',
                wished ? 'border-gold-500/50 bg-gold-500/10 text-gold-300' : 'border-hairline bg-ink/40 text-muted hover:text-cream'
              )}
            >
              <Heart size={15} fill={wished ? 'currentColor' : 'none'} />
            </button>
            <button
              aria-label="Quick view"
              onClick={() => setQuickView(product.slug)}
              className="grid h-9 w-9 translate-x-2 place-items-center border border-hairline bg-ink/40 text-muted opacity-0 backdrop-blur-md transition-all duration-500 hover:text-cream group-hover:translate-x-0 group-hover:opacity-100"
            >
              <Eye size={15} />
            </button>
            <button
              aria-label={comparing ? 'Remove from compare' : 'Add to compare'}
              onClick={() => toggleCompare(product.slug)}
              className={cn(
                'grid h-9 w-9 translate-x-2 place-items-center border backdrop-blur-md transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100',
                comparing ? 'border-gold-500/50 bg-gold-500/10 text-gold-300 opacity-100' : 'border-hairline bg-ink/40 text-muted opacity-0 hover:text-cream'
              )}
            >
              <Scale size={15} />
            </button>
          </div>
        </div>

        {/* visual */}
        <Link href={`/watches/${product.slug}`} className="block">
          <div className="relative aspect-[4/5] overflow-hidden">
            <div className="absolute inset-0 bg-radial-fade opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
            <div className="absolute left-1/2 top-1/2 h-[68%] w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/5 blur-3xl transition-all duration-700 group-hover:bg-gold-500/10" />
            <motion.div
              className="absolute inset-0 flex items-center justify-center p-8"
              whileHover={{ scale: 1.06 }}
              transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
            >
              <div className="h-full w-full transition-transform duration-700 ease-luxe group-hover:-translate-y-1">
                <WatchVisual product={product} className="h-full w-full drop-shadow-2xl" />
              </div>
            </motion.div>
          </div>
        </Link>

        {/* details */}
        <div className="relative border-t border-hairline p-5">
          <div className="flex items-center justify-between">
            <span className="text-[0.6rem] uppercase tracking-luxe text-gold-300/80">{collection?.name}</span>
            <Stars rating={product.rating} size={12} />
          </div>
          <Link href={`/watches/${product.slug}`} className="mt-2 block">
            <h3 className="flex items-center justify-between font-serif text-2xl font-light text-cream transition-colors duration-300 group-hover:text-gold-100">
              {product.name}
              <ArrowUpRight size={18} className="translate-y-1 text-muted opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:text-gold-300 group-hover:opacity-100" />
            </h3>
          </Link>
          <p className="mt-1.5 line-clamp-1 text-xs text-muted">{product.category} · {product.caseSize} · {product.movement}</p>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-lg font-light tracking-tight text-cream">{formatPrice(product.price)}</span>
            {product.oldPrice && <span className="text-sm text-muted/60 line-through">{formatPrice(product.oldPrice)}</span>}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
