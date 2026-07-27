'use client';

import Link from 'next/link';
import { MessageCircleQuestion } from 'lucide-react';
import Accordion from '@/components/ui/Accordion';
import { productFaqs } from '@/data/site';

export default function ProductFaq({ product }) {
  const faqs = productFaqs(product);
  return (
    <section className="border-t border-hairline py-24">
      <div className="container-luxe">
        <div className="grid gap-12 lg:grid-cols-[340px_1fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <span className="eyebrow"><MessageCircleQuestion size={13} /> Questions</span>
            <h2 className="mt-5 font-serif text-4xl font-light text-cream">Answered.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Everything you might wish to know before acquiring the {product.name}. Still curious?
            </p>
            <Link href="/about#contact" className="link-underline mt-4 inline-block text-[0.72rem] uppercase tracking-wide2 text-gold-200">
              Speak to a maison advisor
            </Link>
          </div>
          <Accordion items={faqs} />
        </div>
      </div>
    </section>
  );
}
