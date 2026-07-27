'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import TextReveal from '@/components/motion/TextReveal';

export default function PageHeader({ eyebrow, title, description, breadcrumb = [], align = 'center', accent = '#B88A44' }) {
  return (
    <section className="relative overflow-hidden border-b border-hairline pb-14 pt-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_120%_at_50%_-20%,rgba(184,138,68,0.12),transparent_60%)]" />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[50rem] -translate-x-1/2 rounded-full opacity-20 blur-[110px]"
        style={{ background: accent }}
      />
      <div className="grain absolute inset-0 opacity-30" />

      <div className={`container-luxe relative ${align === 'center' ? 'text-center' : ''}`}>
        {breadcrumb.length > 0 && (
          <motion.nav
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={`flex items-center gap-2 text-[0.66rem] uppercase tracking-wide2 text-muted ${align === 'center' ? 'justify-center' : ''}`}
          >
            {breadcrumb.map((b, i) => (
              <span key={i} className="flex items-center gap-2">
                {b.href ? (
                  <Link href={b.href} className="transition-colors hover:text-cream">{b.label}</Link>
                ) : (
                  <span className="text-gold-300">{b.label}</span>
                )}
                {i < breadcrumb.length - 1 && <ChevronRight size={12} className="text-muted/50" />}
              </span>
            ))}
          </motion.nav>
        )}

        {eyebrow && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className={`eyebrow mt-6 ${align === 'center' ? 'justify-center' : ''}`}
          >
            {eyebrow}
          </motion.p>
        )}

        <TextReveal
          as="h1"
          text={title}
          className={`mt-5 font-serif text-5xl font-light leading-[1.02] text-cream sm:text-6xl lg:text-7xl ${align === 'center' ? 'mx-auto max-w-4xl' : 'max-w-4xl'}`}
        />

        {description && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className={`mt-6 text-pretty text-sm leading-relaxed text-muted sm:text-base ${align === 'center' ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}
          >
            {description}
          </motion.p>
        )}
      </div>
    </section>
  );
}
