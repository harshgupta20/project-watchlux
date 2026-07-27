'use client';

import SectionHeading from '@/components/ui/SectionHeading';
import ProductRail from './ProductRail';
import { useStore } from '@/context/StoreContext';
import { getProduct } from '@/data/products';

export default function RecentlyViewed({ excludeSlug, title = 'Recently Viewed', eyebrow = 'Continue Exploring' }) {
  const { recentlyViewed } = useStore();
  const items = recentlyViewed
    .filter((s) => s !== excludeSlug)
    .map(getProduct)
    .filter(Boolean);

  if (items.length === 0) return null;

  return (
    <section className="border-t border-hairline py-24">
      <div className="container-luxe">
        <SectionHeading eyebrow={eyebrow} title={title} className="mb-12" />
        <ProductRail products={items} />
      </div>
    </section>
  );
}
