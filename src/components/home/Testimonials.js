'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Quote, ArrowLeft, ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Stars from '@/components/ui/Stars';
import { reviewsByCollection } from '@/data/reviews';

// pick a curated set of the strongest quotes across collections
const picks = [
  reviewsByCollection.celestial[0],
  reviewsByCollection.aeon[0],
  reviewsByCollection.meridian[0],
  reviewsByCollection.abyss[0],
  reviewsByCollection.tempo[1],
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const go = (dir) => setI((v) => (v + dir + picks.length) % picks.length);
  const t = picks[i];

  return (
    <section className="relative overflow-hidden border-y border-hairline py-30">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/5 blur-[120px]" />
      <div className="container-luxe relative">
        <SectionHeading eyebrow="In Their Words" title="Worn Around the World" align="center" className="mb-16" />

        <div className="mx-auto max-w-3xl text-center">
          <Quote size={40} className="mx-auto text-gold-500/40" />
          <div className="relative mt-8 min-h-[220px] sm:min-h-[180px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
                transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
              >
                <p className="text-balance font-serif text-2xl font-light italic leading-[1.35] text-cream sm:text-3xl">
                  “{t.body}”
                </p>
                <div className="mt-8 flex flex-col items-center gap-3">
                  <Stars rating={t.rating} size={15} />
                  <p className="text-sm text-cream">{t.name}</p>
                  <p className="text-[0.66rem] uppercase tracking-luxe text-muted">{t.location} · Verified Owner</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6">
            <button onClick={() => go(-1)} aria-label="Previous" className="grid h-11 w-11 place-items-center border border-hairline text-muted transition-colors hover:border-gold-500/50 hover:text-cream">
              <ArrowLeft size={16} />
            </button>
            <div className="flex gap-2">
              {picks.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setI(idx)}
                  aria-label={`Testimonial ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-500 ${idx === i ? 'w-8 bg-gold-gradient' : 'w-1.5 bg-muted/40'}`}
                />
              ))}
            </div>
            <button onClick={() => go(1)} aria-label="Next" className="grid h-11 w-11 place-items-center border border-hairline text-muted transition-colors hover:border-gold-500/50 hover:text-cream">
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
