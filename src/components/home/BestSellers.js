import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import ProductRail from '@/components/product/ProductRail';
import { bestSellers } from '@/data/products';

export default function BestSellers() {
  return (
    <section className="py-24">
      <div className="container-luxe">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Most Coveted"
            title="The Maison Icons"
            description="The timepieces our clients return for — each a fluent statement of the maison’s craft."
          />
          <Link href="/watches" className="link-underline hidden shrink-0 items-center gap-2 text-[0.72rem] uppercase tracking-wide2 text-gold-200 sm:inline-flex">
            View all <ArrowUpRight size={14} />
          </Link>
        </div>
        <div className="mt-14">
          <ProductRail products={bestSellers} />
        </div>
      </div>
    </section>
  );
}
