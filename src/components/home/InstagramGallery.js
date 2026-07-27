'use client';

import { motion } from 'framer-motion';
import { Instagram, Heart } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import WatchVisual from '@/components/product/WatchVisual';
import { products } from '@/data/products';

// Curate a visually varied set for the "feed"
const feed = [
  { slug: 'aeon-solaire', caption: 'Golden hour, quite literally.', likes: '4,182', tone: '#241d12' },
  { slug: 'meridian-gmt-azur', caption: 'Altitude, on the wrist.', likes: '3,047', tone: '#0e1f30' },
  { slug: 'abyss-verdant', caption: 'The colour of the deep.', likes: '5,610', tone: '#0c2419' },
  { slug: 'celestial-moonphase', caption: 'A private sky.', likes: '7,924', tone: '#0a1430' },
  { slug: 'tempo-panda', caption: 'Paddock, 1967.', likes: '2,861', tone: '#1a1a1a' },
  { slug: 'heritage-1927', caption: 'Where it began.', likes: '3,530', tone: '#1c150a' },
];

export default function InstagramGallery() {
  return (
    <section className="py-24">
      <div className="container-luxe">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="@aeterna" title="From the Community" description="Share your maison moment with #AeternaTime." />
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="link-underline inline-flex items-center gap-2 text-[0.72rem] uppercase tracking-wide2 text-gold-200">
            <Instagram size={15} /> Follow the maison
          </a>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {feed.map((item, i) => {
            const p = products.find((x) => x.slug === item.slug);
            return (
              <motion.a
                key={item.slug}
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: (i % 6) * 0.06, ease: [0.19, 1, 0.22, 1] }}
                className="group relative aspect-square overflow-hidden border border-hairline"
                style={{ background: `radial-gradient(120% 120% at 30% 20%, ${item.tone}, #0d0d0d 70%)` }}
              >
                <div className="grain absolute inset-0 opacity-30" />
                <div className="absolute inset-0 flex items-center justify-center p-4 transition-transform duration-700 ease-luxe group-hover:scale-110">
                  <WatchVisual product={p} className="h-full w-full" />
                </div>
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/90 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <p className="text-xs text-cream">{item.caption}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-[0.66rem] text-gold-200">
                    <Heart size={11} fill="currentColor" /> {item.likes}
                  </p>
                </div>
                <Instagram size={16} className="absolute right-3 top-3 text-cream/70 opacity-0 transition-opacity group-hover:opacity-100" />
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
