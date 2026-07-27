'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import WatchVisual from '@/components/product/WatchVisual';
import Reveal from '@/components/motion/Reveal';
import TextReveal from '@/components/motion/TextReveal';
import { getProduct } from '@/data/products';
import { formatPrice } from '@/lib/utils';

const feature = getProduct('celestial-tourbillon');

export default function FeaturedShowcase() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-8, 8]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1.05, 0.95]);

  const specs = [
    ['Complication', 'Flying tourbillon'],
    ['Edition', '25 pieces'],
    ['Case', '950 platinum'],
    ['Assembly', '11 months'],
  ];

  return (
    <section ref={ref} className="relative overflow-hidden border-y border-hairline bg-ink-950 py-30">
      <div className="grain absolute inset-0 opacity-30" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#5B6BA8]/10 blur-[130px]" />

      <div className="container-luxe relative grid items-center gap-16 lg:grid-cols-2">
        {/* visual */}
        <motion.div style={{ y }} className="relative order-2 flex justify-center lg:order-1">
          <motion.div style={{ rotate, scale }} className="w-[70%] max-w-sm lg:w-full">
            <WatchVisual product={feature} animate className="h-full w-full drop-shadow-[0_50px_90px_rgba(0,0,0,0.7)]" />
          </motion.div>
        </motion.div>

        {/* copy */}
        <div className="order-1 lg:order-2">
          <Reveal direction="fade"><span className="eyebrow">The Pinnacle · Celestial</span></Reveal>
          <TextReveal as="h2" text="The Tourbillon" className="mt-5 font-serif text-5xl font-light leading-none text-cream sm:text-7xl" />
          <Reveal direction="up" delay={0.15}>
            <p className="mt-6 max-w-md text-pretty leading-relaxed text-muted">
              A one-minute flying tourbillon whose cage weighs three tenths of a gram, battling gravity in an open aperture at six o’clock. Twenty-five will ever exist. Each takes a single master eleven months to complete.
            </p>
          </Reveal>

          <div className="mt-8 grid max-w-md grid-cols-2 gap-px overflow-hidden border border-hairline bg-hairline">
            {specs.map(([k, v], i) => (
              <Reveal key={k} direction="up" delay={0.2 + i * 0.06} className="bg-ink-950 p-5">
                <p className="text-[0.58rem] uppercase tracking-luxe text-muted">{k}</p>
                <p className="mt-1.5 font-serif text-xl font-light text-cream">{v}</p>
              </Reveal>
            ))}
          </div>

          <Reveal direction="up" delay={0.4}>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link href={`/watches/${feature.slug}`} className="btn-gold group">
                Discover the Tourbillon
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <span className="font-serif text-2xl font-light text-cream">{formatPrice(feature.price)}</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
