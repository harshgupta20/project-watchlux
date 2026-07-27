'use client';

import { motion } from 'framer-motion';
import Reveal from '@/components/motion/Reveal';
import Counter from '@/components/motion/Counter';
import TextReveal from '@/components/motion/TextReveal';
import { maisonStats } from '@/data/site';

export default function Manifesto() {
  return (
    <section className="relative overflow-hidden py-30">
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-full -translate-x-1/2 bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
      <div className="container-luxe">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal direction="fade"><span className="eyebrow justify-center">The Philosophy</span></Reveal>
          <TextReveal
            as="h2"
            text="We do not make watches to tell the time. We make them to keep it — across a lifetime, and the ones that follow."
            className="mt-8 font-serif text-3xl font-light leading-[1.25] text-cream sm:text-4xl lg:text-[2.9rem]"
          />
          <Reveal direction="up" delay={0.2}>
            <p className="mx-auto mt-8 max-w-2xl text-pretty text-sm leading-relaxed text-muted sm:text-base">
              Every AETERNA is a conversation between disciplines — the engineer’s precision, the artisan’s patience, the designer’s restraint. Nothing leaves Geneva until all three agree.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden border border-hairline bg-hairline lg:grid-cols-4">
          {maisonStats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="group bg-ink px-6 py-12 text-center transition-colors duration-500 hover:bg-surface"
            >
              <p className="font-serif text-5xl font-light text-cream sm:text-6xl">
                <Counter to={s.value} suffix={s.suffix} className="text-gold-gradient" />
              </p>
              <p className="mt-3 text-[0.66rem] uppercase tracking-luxe text-muted">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
