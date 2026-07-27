'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import TextReveal from '@/components/motion/TextReveal';
import Reveal from '@/components/motion/Reveal';

export default function LifestyleBanner() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);

  return (
    <section ref={ref} className="relative flex min-h-[80vh] items-center overflow-hidden">
      {/* editorial "photography" rendered as layered gradients + grain */}
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_20%_20%,#241d12_0%,#0d0d0d_60%)]" />
        <div className="absolute inset-0 bg-[conic-gradient(from_200deg_at_70%_60%,rgba(184,138,68,0.22),transparent_40%,rgba(30,40,60,0.25)_70%,transparent)]" />
        <div className="grain absolute inset-0 opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      </motion.div>

      <div className="container-luxe relative z-10">
        <div className="max-w-2xl">
          <Reveal direction="fade"><span className="eyebrow">A Companion for Life</span></Reveal>
          <TextReveal
            as="h2"
            text="The hours you keep deserve keeping well."
            className="mt-6 font-serif text-4xl font-light leading-[1.05] text-cream sm:text-6xl lg:text-7xl"
          />
          <Reveal direction="up" delay={0.2}>
            <p className="mt-7 max-w-lg text-pretty text-base leading-relaxed text-muted sm:text-lg">
              A boardroom in Singapore. A dive off the Azores. A wedding in Provence. Wherever the hours take you, an AETERNA is built to be present — and to remember.
            </p>
          </Reveal>
          <Reveal direction="up" delay={0.3}>
            <Link href="/about" className="btn-outline group mt-9">
              Read the Maison Story
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
