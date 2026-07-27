'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import WatchVisual from '@/components/product/WatchVisual';
import { collections } from '@/data/collections';
import { getByCollection } from '@/data/products';

export default function CategoriesGrid() {
  return (
    <section className="py-24">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Six Worlds"
          title="Explore the Collections"
          description="From ultra-thin dress watches to the flying tourbillon, each collection speaks a distinct dialect of the same language."
          align="center"
          className="mb-16"
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {collections.map((c, i) => {
            const sample = getByCollection(c.id)[0];
            return (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.19, 1, 0.22, 1] }}
              >
                <Link
                  href={`/collections/${c.id}`}
                  className="group relative flex h-full flex-col justify-between overflow-hidden border border-hairline bg-gradient-to-b from-surface to-ink p-8 transition-all duration-700 hover:border-gold-500/30"
                >
                  <div
                    className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-10 blur-3xl transition-all duration-700 group-hover:opacity-25"
                    style={{ background: c.accent }}
                  />
                  <div className="relative flex items-start justify-between">
                    <div>
                      <p className="text-[0.6rem] uppercase tracking-luxe text-gold-300/80">{c.subtitle} · {c.year}</p>
                      <h3 className="mt-2 font-serif text-4xl font-light text-cream group-hover:text-gold-100">{c.name}</h3>
                      <p className="mt-1 text-sm italic text-muted">{c.tagline}</p>
                    </div>
                    <ArrowUpRight size={22} className="text-muted transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gold-300" />
                  </div>

                  <div className="relative my-6 flex justify-center">
                    <div className="h-40 w-40 transition-transform duration-700 ease-luxe group-hover:scale-110 group-hover:-rotate-3">
                      <WatchVisual product={sample} className="h-full w-full drop-shadow-xl" />
                    </div>
                  </div>

                  <p className="relative text-xs leading-relaxed text-muted">{c.description.split('.')[0]}.</p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
