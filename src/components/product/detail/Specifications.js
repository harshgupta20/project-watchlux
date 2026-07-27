'use client';

import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';

export default function Specifications({ product }) {
  const entries = Object.entries(product.specs).filter(([, v]) => v);
  const mid = Math.ceil(entries.length / 2);
  const cols = [entries.slice(0, mid), entries.slice(mid)];

  return (
    <section id="specifications" className="scroll-mt-32 border-t border-hairline py-24">
      <div className="container-luxe">
        <SectionHeading eyebrow="Technical Dossier" title="Specifications" className="mb-14" />
        <div className="grid gap-x-16 gap-y-0 lg:grid-cols-2">
          {cols.map((col, ci) => (
            <div key={ci}>
              {col.map(([k, v], i) => (
                <motion.div
                  key={k}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.03 }}
                  className="flex items-baseline justify-between gap-6 border-b border-hairline py-4"
                >
                  <span className="text-[0.66rem] uppercase tracking-wide2 text-muted">{k}</span>
                  <span className="text-right text-sm text-cream">{v}</span>
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
