'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Clock } from 'lucide-react';
import WatchVisual from '@/components/product/WatchVisual';
import { journal, journalCategories } from '@/data/journal';
import { cn } from '@/lib/utils';

function ArticleVisual({ article, className }) {
  return (
    <div className={cn('relative overflow-hidden', className)} style={{ background: `radial-gradient(120% 120% at 30% 20%, ${article.accent}33, #0d0d0d 70%)` }}>
      <div className="grain absolute inset-0 opacity-30" />
      <div className="absolute inset-0 flex items-center justify-center p-8 transition-transform duration-700 ease-luxe group-hover:scale-110">
        <WatchVisual caseMetal={article.caseMetal} dial={article.dial} className="h-full w-full max-h-full max-w-[70%]" />
      </div>
    </div>
  );
}

export default function JournalIndex() {
  const [cat, setCat] = useState('All');
  const featured = journal.find((a) => a.featured);
  const cats = ['All', ...journalCategories];
  const list = journal.filter((a) => (cat === 'All' ? true : a.category === cat));

  return (
    <section className="py-16">
      <div className="container-luxe">
        {/* featured */}
        {cat === 'All' && featured && (
          <Link href={`/journal/${featured.slug}`} className="group mb-16 grid overflow-hidden border border-hairline bg-gradient-to-br from-surface to-ink transition-colors hover:border-gold-500/30 lg:grid-cols-2">
            <ArticleVisual article={featured} className="aspect-[4/3] lg:aspect-auto" />
            <div className="flex flex-col justify-center p-10 lg:p-16">
              <div className="flex items-center gap-3 text-[0.62rem] uppercase tracking-luxe text-gold-300/80">
                <span>Featured · {featured.category}</span>
                <span className="flex items-center gap-1 text-muted"><Clock size={11} /> {featured.readTime}</span>
              </div>
              <h2 className="mt-4 font-serif text-4xl font-light leading-tight text-cream group-hover:text-gold-100 sm:text-5xl">{featured.title}</h2>
              <p className="mt-5 max-w-lg text-pretty leading-relaxed text-muted">{featured.excerpt}</p>
              <div className="mt-7 flex items-center gap-4">
                <span className="grid h-10 w-10 place-items-center rounded-full border border-hairline bg-surface font-serif text-sm text-gold-200">{featured.author.split(' ').map((n) => n[0]).join('')}</span>
                <div>
                  <p className="text-sm text-cream">{featured.author}</p>
                  <p className="text-[0.64rem] uppercase tracking-wide text-muted">{featured.role}</p>
                </div>
                <ArrowUpRight size={20} className="ml-auto text-muted transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gold-300" />
              </div>
            </div>
          </Link>
        )}

        {/* filter */}
        <div className="mb-10 flex flex-wrap items-center gap-3 border-b border-hairline pb-6">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={cn('border px-4 py-2 text-[0.68rem] uppercase tracking-wide2 transition-colors', cat === c ? 'border-gold-500/50 bg-gold-500/5 text-gold-100' : 'border-hairline text-muted hover:text-cream')}
            >
              {c}
            </button>
          ))}
        </div>

        {/* grid */}
        <motion.div layout className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((a, i) => (
              <motion.article
                key={a.slug}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
              >
                <Link href={`/journal/${a.slug}`} className="group block">
                  <ArticleVisual article={a} className="aspect-[4/3] border border-hairline" />
                  <div className="mt-5">
                    <div className="flex items-center gap-3 text-[0.6rem] uppercase tracking-luxe text-gold-300/80">
                      <span>{a.category}</span>
                      <span className="flex items-center gap-1 text-muted"><Clock size={10} /> {a.readTime}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-2xl font-light leading-tight text-cream group-hover:text-gold-100">{a.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{a.excerpt}</p>
                    <p className="mt-4 text-[0.64rem] uppercase tracking-wide text-muted">{a.author} · {new Date(a.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</p>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
