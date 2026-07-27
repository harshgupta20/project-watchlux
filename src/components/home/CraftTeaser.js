'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/motion/Reveal';
import TextReveal from '@/components/motion/TextReveal';
import { craftPillars } from '@/data/site';

export default function CraftTeaser() {
  return (
    <section className="relative overflow-hidden py-30">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_60%_at_50%_100%,rgba(184,138,68,0.08),transparent)]" />
      <div className="container-luxe relative">
        <div className="grid gap-16 lg:grid-cols-2">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal direction="fade"><span className="eyebrow">The Atelier</span></Reveal>
            <TextReveal as="h2" text="Made by hand, under one roof." className="mt-5 font-serif text-4xl font-light leading-[1.05] text-cream sm:text-5xl lg:text-6xl" />
            <Reveal direction="up" delay={0.15}>
              <p className="mt-6 max-w-md text-pretty leading-relaxed text-muted">
                From the first sketch to the final regulation, every AETERNA is created within our Geneva manufacture. No outsourced movements. No shortcuts. Only the slow accumulation of craft.
              </p>
            </Reveal>
            <Reveal direction="up" delay={0.25}>
              <Link href="/craftsmanship" className="link-underline mt-8 inline-flex items-center gap-2 text-[0.72rem] uppercase tracking-wide2 text-gold-200">
                Enter the atelier <ArrowUpRight size={14} />
              </Link>
            </Reveal>
          </div>

          <div className="space-y-px border border-hairline bg-hairline">
            {craftPillars.map((p, i) => (
              <motion.div
                key={p.n}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.19, 1, 0.22, 1] }}
                className="group flex items-start gap-6 bg-ink p-8 transition-colors duration-500 hover:bg-surface"
              >
                <span className="font-serif text-3xl font-light text-gold-500/50 transition-colors group-hover:text-gold-300">{p.n}</span>
                <div>
                  <h3 className="font-serif text-2xl font-light text-cream">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
