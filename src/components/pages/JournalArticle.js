'use client';

import Link from 'next/link';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Clock, Share2 } from 'lucide-react';
import WatchVisual from '@/components/product/WatchVisual';
import Newsletter from '@/components/commerce/Newsletter';
import { journal } from '@/data/journal';

export default function JournalArticle({ article }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const more = journal.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <motion.div style={{ scaleX }} className="fixed left-0 top-0 z-50 h-0.5 w-full origin-left bg-gold-gradient" />

      {/* hero */}
      <section className="relative overflow-hidden border-b border-hairline pb-16 pt-14" style={{ background: `radial-gradient(90% 100% at 50% -10%, ${article.accent}22, transparent 55%)` }}>
        <div className="grain absolute inset-0 opacity-30" />
        <div className="container-luxe relative max-w-3xl text-center">
          <Link href="/journal" className="inline-flex items-center gap-2 text-[0.66rem] uppercase tracking-wide2 text-muted transition-colors hover:text-cream">
            <ArrowLeft size={13} /> The Journal
          </Link>
          <div className="mt-6 flex items-center justify-center gap-3 text-[0.62rem] uppercase tracking-luxe text-gold-300/80">
            <span>{article.category}</span>
            <span className="flex items-center gap-1 text-muted"><Clock size={11} /> {article.readTime}</span>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="mt-5 font-serif text-4xl font-light leading-[1.05] text-cream sm:text-6xl"
          >
            {article.title}
          </motion.h1>
          <div className="mt-8 flex items-center justify-center gap-4">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-hairline bg-surface font-serif text-sm text-gold-200">{article.author.split(' ').map((n) => n[0]).join('')}</span>
            <div className="text-left">
              <p className="text-sm text-cream">{article.author}</p>
              <p className="text-[0.64rem] uppercase tracking-wide text-muted">{article.role} · {new Date(article.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
            </div>
          </div>
        </div>
      </section>

      {/* feature visual */}
      <div className="container-luxe">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}
          className="relative mx-auto -mt-2 flex aspect-[16/9] max-w-4xl items-center justify-center overflow-hidden border border-hairline"
          style={{ background: `radial-gradient(100% 120% at 50% 20%, ${article.accent}33, #0d0d0d 70%)` }}
        >
          <div className="grain absolute inset-0 opacity-30" />
          <div className="h-3/4 w-3/4 max-w-xs animate-float">
            <WatchVisual caseMetal={article.caseMetal} dial={article.dial} animate className="h-full w-full drop-shadow-2xl" />
          </div>
        </motion.div>
      </div>

      {/* body */}
      <article className="container-luxe py-16">
        <div className="mx-auto max-w-2xl">
          {article.body.map((para, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.6 }}
              className={i === 0
                ? 'text-pretty text-xl font-light leading-relaxed text-cream/90 first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:font-light first-letter:leading-[0.8] first-letter:text-gold-gradient'
                : 'mt-6 text-pretty text-lg font-light leading-relaxed text-cream/85'}
            >
              {para}
            </motion.p>
          ))}

          <div className="mt-12 flex items-center justify-between border-y border-hairline py-6">
            <p className="text-sm text-muted">Written in Geneva by {article.author}</p>
            <button className="flex items-center gap-2 text-[0.68rem] uppercase tracking-wide2 text-muted hover:text-gold-200"><Share2 size={14} /> Share</button>
          </div>
        </div>
      </article>

      {/* newsletter */}
      <section className="border-y border-hairline py-16">
        <div className="container-luxe mx-auto max-w-xl text-center">
          <span className="eyebrow justify-center">The Maison Letter</span>
          <h3 className="mt-5 font-serif text-3xl font-light text-cream">More stories, once a month.</h3>
          <div className="mx-auto mt-6 max-w-md"><Newsletter /></div>
        </div>
      </section>

      {/* more articles */}
      <section className="py-16">
        <div className="container-luxe">
          <h3 className="font-serif text-3xl font-light text-cream">Continue reading</h3>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {more.map((a) => (
              <Link key={a.slug} href={`/journal/${a.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden border border-hairline" style={{ background: `radial-gradient(120% 120% at 30% 20%, ${a.accent}33, #0d0d0d 70%)` }}>
                  <div className="grain absolute inset-0 opacity-30" />
                  <div className="absolute inset-0 flex items-center justify-center p-8 transition-transform duration-700 group-hover:scale-110">
                    <WatchVisual caseMetal={a.caseMetal} dial={a.dial} className="h-full w-full max-w-[65%]" />
                  </div>
                </div>
                <p className="mt-4 text-[0.6rem] uppercase tracking-luxe text-gold-300/80">{a.category}</p>
                <h4 className="mt-2 flex items-start justify-between gap-2 font-serif text-xl font-light text-cream group-hover:text-gold-100">
                  {a.title}
                  <ArrowUpRight size={16} className="mt-1 shrink-0 text-muted transition-all group-hover:text-gold-300" />
                </h4>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
