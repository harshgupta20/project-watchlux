'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, Star, PenLine } from 'lucide-react';
import Stars from '@/components/ui/Stars';
import { getReviews, ratingBreakdown } from '@/data/reviews';
import { cn } from '@/lib/utils';

export default function Reviews({ product }) {
  const reviews = getReviews(product);
  const breakdown = ratingBreakdown(reviews, product.rating);
  const [writing, setWriting] = useState(false);
  const [hover, setHover] = useState(0);
  const [rating, setRating] = useState(5);

  return (
    <section id="reviews" className="scroll-mt-32 border-t border-hairline py-24">
      <div className="container-luxe">
        <div className="grid gap-12 lg:grid-cols-[340px_1fr] lg:gap-20">
          {/* summary */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <span className="eyebrow">Owner Reviews</span>
            <div className="mt-6 flex items-end gap-4">
              <span className="font-serif text-7xl font-light leading-none text-cream">{product.rating}</span>
              <div className="pb-2">
                <Stars rating={product.rating} size={16} />
                <p className="mt-1 text-xs text-muted">Based on {product.reviewCount} verified owners</p>
              </div>
            </div>

            <div className="mt-8 space-y-2.5">
              {breakdown.map((b) => (
                <div key={b.stars} className="flex items-center gap-3">
                  <span className="flex w-8 items-center gap-1 text-xs text-muted">{b.stars} <Star size={10} className="text-gold-400" fill="currentColor" /></span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${b.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
                      className="h-full bg-gold-gradient"
                    />
                  </div>
                  <span className="w-8 text-right text-xs text-muted">{b.pct}%</span>
                </div>
              ))}
            </div>

            <button onClick={() => setWriting((v) => !v)} className="btn-outline mt-8 w-full">
              <PenLine size={14} /> Write a Review
            </button>
          </div>

          {/* list + form */}
          <div>
            {writing && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mb-10 overflow-hidden border border-gold-500/20 bg-surface/50 p-6"
              >
                <h3 className="font-serif text-2xl font-light text-cream">Share your experience</h3>
                <div className="mt-4 flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button key={s} onMouseEnter={() => setHover(s)} onMouseLeave={() => setHover(0)} onClick={() => setRating(s)}>
                      <Star size={22} className={cn((hover || rating) >= s ? 'text-gold-400' : 'text-gold-500/25')} fill={(hover || rating) >= s ? 'currentColor' : 'none'} />
                    </button>
                  ))}
                </div>
                <input placeholder="Review title" className="field-box mt-4" />
                <textarea placeholder="Tell us about the fit, finishing, and how it wears…" rows={4} className="field-box mt-3 resize-none" />
                <div className="mt-4 flex gap-3">
                  <button onClick={() => setWriting(false)} className="btn-gold">Submit Review</button>
                  <button onClick={() => setWriting(false)} className="btn-ghost">Cancel</button>
                </div>
              </motion.div>
            )}

            <div className="space-y-px border border-hairline bg-hairline">
              {reviews.map((r, i) => (
                <motion.article
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
                  className="bg-ink p-6"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-full border border-hairline bg-surface font-serif text-sm text-gold-200">
                        {r.name.split(' ').map((n) => n[0]).join('')}
                      </span>
                      <div>
                        <p className="flex items-center gap-1.5 text-sm text-cream">{r.name} {r.verified && <BadgeCheck size={13} className="text-gold-400" />}</p>
                        <p className="text-[0.66rem] uppercase tracking-wide text-muted">{r.location}</p>
                      </div>
                    </div>
                    <Stars rating={r.rating} size={13} />
                  </div>
                  <h4 className="mt-4 font-serif text-lg font-light text-cream">{r.title}</h4>
                  <p className="mt-2 text-pretty text-sm leading-relaxed text-muted">{r.body}</p>
                  <p className="mt-3 text-[0.64rem] uppercase tracking-wide text-muted/60">Verified purchase · {new Date(r.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
