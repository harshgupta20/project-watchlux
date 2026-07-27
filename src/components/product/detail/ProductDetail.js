'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import Gallery from './Gallery';
import PurchasePanel from './PurchasePanel';
import ProductStory from './ProductStory';
import Specifications from './Specifications';
import Reviews from './Reviews';
import ProductFaq from './ProductFaq';
import RelatedProducts from './RelatedProducts';
import RecentlyViewed from '@/components/product/RecentlyViewed';
import { useStore } from '@/context/StoreContext';
import { getCollection } from '@/data/collections';

export default function ProductDetail({ product }) {
  const { viewProduct } = useStore();
  const [dial, setDial] = useState(product.dial);
  const [strap, setStrap] = useState(product.straps[0]);
  const collection = getCollection(product.collection);

  useEffect(() => {
    viewProduct(product.slug);
  }, [product.slug, viewProduct]);

  return (
    <>
      {/* breadcrumb */}
      <div className="container-luxe pt-6">
        <nav className="flex items-center gap-2 text-[0.66rem] uppercase tracking-wide2 text-muted">
          <Link href="/" className="hover:text-cream">Home</Link>
          <ChevronRight size={12} className="text-muted/50" />
          <Link href="/watches" className="hover:text-cream">Watches</Link>
          <ChevronRight size={12} className="text-muted/50" />
          <Link href={`/collections/${collection.id}`} className="hover:text-cream">{collection.name}</Link>
          <ChevronRight size={12} className="text-muted/50" />
          <span className="text-gold-300">{product.name}</span>
        </nav>
      </div>

      {/* main */}
      <section className="py-10">
        <div className="container-luxe grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Gallery product={product} dial={dial} setDial={setDial} />
          <PurchasePanel product={product} dial={dial} setDial={setDial} strap={strap} setStrap={setStrap} />
        </div>
      </section>

      <ProductStory product={product} />
      <Specifications product={product} />
      <Reviews product={product} />
      <ProductFaq product={product} />
      <RelatedProducts product={product} />
      <RecentlyViewed excludeSlug={product.slug} />
    </>
  );
}
