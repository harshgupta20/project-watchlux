'use client';

import { motion } from 'framer-motion';
import { Gem, Cog, Ruler, Droplets, Sparkles } from 'lucide-react';
import Reveal from '@/components/motion/Reveal';
import TextReveal from '@/components/motion/TextReveal';
import MovementVisual from './MovementVisual';
import { milestones } from '@/data/site';

export default function ProductStory({ product }) {
  const materialCards = [
    { Icon: Cog, label: 'Movement', value: product.caliber, sub: product.movement },
    { Icon: Gem, label: 'Case', value: product.material, sub: `${product.caseSize} · ${product.thickness}` },
    { Icon: Droplets, label: 'Water Resistance', value: product.waterResistance, sub: product.crystal.split(' ').slice(-1)[0] },
    { Icon: Ruler, label: 'Power Reserve', value: product.powerReserve, sub: product.frequency },
  ];

  return (
    <section className="border-t border-hairline py-24">
      <div className="container-luxe">
        {/* Story */}
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <Reveal direction="fade"><span className="eyebrow">The Story</span></Reveal>
            <TextReveal as="h2" text="Every piece begins with a reason to exist." className="mt-5 font-serif text-3xl font-light leading-tight text-cream sm:text-4xl" />
          </div>
          <div>
            <Reveal direction="up">
              <p className="text-pretty text-lg font-light leading-relaxed text-cream/90">{product.description}</p>
            </Reveal>
            <Reveal direction="up" delay={0.1}>
              <p className="mt-6 text-pretty leading-relaxed text-muted">{product.story}</p>
            </Reveal>
          </div>
        </div>

        {/* Materials grid */}
        <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {materialCards.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group border border-hairline bg-gradient-to-b from-surface to-ink p-6 transition-colors hover:border-gold-500/30"
            >
              <m.Icon size={22} className="text-gold-400" />
              <p className="mt-5 text-[0.6rem] uppercase tracking-luxe text-muted">{m.label}</p>
              <p className="mt-1.5 font-serif text-xl font-light text-cream">{m.value}</p>
              <p className="mt-1 text-xs text-muted">{m.sub}</p>
            </motion.div>
          ))}
        </div>

        {/* Features + movement */}
        <div className="mt-20 grid items-center gap-16 lg:grid-cols-2">
          <div className="relative order-2 flex justify-center lg:order-1">
            <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/10 blur-3xl" />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="w-3/4 max-w-sm"
            >
              <MovementVisual product={product} className="h-full w-full drop-shadow-2xl" large />
            </motion.div>
          </div>
          <div className="order-1 lg:order-2">
            <Reveal direction="fade"><span className="eyebrow"><Sparkles size={13} /> The Details</span></Reveal>
            <h3 className="mt-5 font-serif text-4xl font-light text-cream">Considered, to the last degree.</h3>
            <ul className="mt-8 space-y-4">
              {product.features.map((f, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="flex items-start gap-4 border-b border-hairline pb-4"
                >
                  <span className="mt-1 font-serif text-sm text-gold-500/60">0{i + 1}</span>
                  <span className="text-cream/90">{f}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        {/* Maison timeline */}
        <div className="mt-24">
          <Reveal direction="fade" className="text-center"><span className="eyebrow justify-center">Part of a Lineage</span></Reveal>
          <h3 className="mt-5 text-center font-serif text-3xl font-light text-cream sm:text-4xl">A century of hours</h3>
          <div className="no-scrollbar mt-12 flex gap-6 overflow-x-auto pb-4">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
                className="relative w-64 shrink-0 border-t border-hairline pt-5"
              >
                <span className="absolute -top-1.5 left-0 h-3 w-3 rounded-full border border-gold-500/50 bg-ink" />
                <p className="font-serif text-3xl font-light text-gold-gradient">{m.year}</p>
                <p className="mt-2 text-sm text-cream">{m.title}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{m.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
