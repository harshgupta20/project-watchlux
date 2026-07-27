'use client';

import { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import ProductCard from './ProductCard';

export default function ProductRail({ products, className = '' }) {
  const ref = useRef(null);

  const scroll = (dir) => {
    const el = ref.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8;
    el.scrollBy({ left: dir === 'next' ? amount : -amount, behavior: 'smooth' });
  };

  return (
    <div className={className}>
      <div
        ref={ref}
        className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-2 sm:mx-0 sm:px-0"
      >
        {products.map((p, i) => (
          <div key={p.id} className="w-[80%] shrink-0 snap-start sm:w-[46%] lg:w-[31%] xl:w-[23.5%]">
            <ProductCard product={p} index={i} />
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center gap-3">
        <button onClick={() => scroll('prev')} aria-label="Previous" className="grid h-11 w-11 place-items-center border border-hairline text-muted transition-colors hover:border-gold-500/50 hover:text-cream">
          <ArrowLeft size={16} />
        </button>
        <button onClick={() => scroll('next')} aria-label="Next" className="grid h-11 w-11 place-items-center border border-hairline text-muted transition-colors hover:border-gold-500/50 hover:text-cream">
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
