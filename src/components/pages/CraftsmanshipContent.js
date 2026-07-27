'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Cog, Palette, Hammer, Sparkles } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/motion/Reveal';
import TextReveal from '@/components/motion/TextReveal';
import Counter from '@/components/motion/Counter';
import WatchVisual from '@/components/product/WatchVisual';
import MovementVisual from '@/components/product/detail/MovementVisual';
import { getProduct } from '@/data/products';

const pillars = [
  { Icon: Cog, n: '01', title: 'The Movement', dial: 'black', metal: 'platinum', movement: true,
    text: 'Every caliber is conceived, machined, and regulated under our own roof. Bridges are bevelled by hand — anglage — and finished with Côtes de Genève striping that will spend its life hidden beneath a caseback. We regulate each movement in six positions over a fortnight before it is deemed worthy.' },
  { Icon: Palette, n: '02', title: 'The Dial', dial: 'blue', metal: 'steel',
    text: 'Grand-feu enamel fired at 800°C, aventurine cut from a single pour, guilloché turned by hand on a century-old rose engine. A single dial can demand nine firings — one dust mote means beginning again. It is the slowest surface we make, and the first thing you will love.' },
  { Icon: Hammer, n: '03', title: 'The Case', dial: 'champagne', metal: 'yellowgold',
    text: 'Cases are drawn from solid metal and hand-polished on tin and zinc laps charged with diamond paste, working from coarse to fine over a full day. The black polish — a mirror that reads as pure shadow — is the last and least forgiving stage. Corners are never rounded to make the work easier.' },
  { Icon: Sparkles, n: '04', title: 'The Finishing', dial: 'silver', metal: 'rosegold',
    text: 'Perlage on the base plate, snailing on the wheels, mirror bevels on the levers. We finish surfaces no owner will ever see because the watch is not a performance — it is an object of integrity, honest all the way through.' },
];

const process = [
  { step: 'I', title: 'Conception', text: 'A reason to exist, sketched by hand before a single line is drawn in CAD.' },
  { step: 'II', title: 'Machining', text: 'Components cut to microns on our own tooling, then deburred by hand.' },
  { step: 'III', title: 'Decoration', text: 'Anglage, striping, and perlage applied at the bench, under the loupe.' },
  { step: 'IV', title: 'Assembly', text: 'A single watchmaker builds each movement, start to finish. No lines.' },
  { step: 'V', title: 'Regulation', text: 'Fourteen days in six positions until the rate is beyond reproach.' },
  { step: 'VI', title: 'Inspection', text: 'Nothing leaves Geneva until three disciplines agree it is worthy.' },
];

export default function CraftsmanshipContent() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <>
      <PageHeader
        eyebrow="The Atelier"
        title="Made by hand, under one roof."
        description="No outsourced movements. No shortcuts. Only the slow accumulation of craft — from the first sketch to the final regulation, entirely within our Geneva manufacture."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Craftsmanship' }]}
        accent="#B88A44"
      />

      {/* opening statement with rotating movement */}
      <section ref={ref} className="relative overflow-hidden py-24">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/8 blur-[110px]" />
        <div className="container-luxe grid items-center gap-16 lg:grid-cols-2">
          <div>
            <TextReveal as="h2" text="A watch is honest all the way through." className="font-serif text-4xl font-light leading-tight text-cream sm:text-5xl" />
            <Reveal direction="up" delay={0.1}>
              <p className="mt-6 text-pretty text-lg font-light leading-relaxed text-cream/90">
                The truest test of a maison is what it does where no one is looking. We finish the underside of every bridge, polish surfaces destined for permanent darkness, and regulate for a fortnight what a machine could pass in an hour.
              </p>
            </Reveal>
            <Reveal direction="up" delay={0.2}>
              <p className="mt-4 text-pretty leading-relaxed text-muted">
                This is not efficiency. It is conviction — and it is the reason an AETERNA can be handed down, serviced, and worn a century after it was made.
              </p>
            </Reveal>
          </div>
          <motion.div style={{ rotate }} className="relative flex justify-center">
            <div className="w-3/4 max-w-sm">
              <MovementVisual product={getProduct('celestial-tourbillon')} className="h-full w-full drop-shadow-2xl" large />
            </div>
          </motion.div>
        </div>
      </section>

      {/* four pillars */}
      <section className="border-y border-hairline">
        {pillars.map((p, i) => (
          <div key={p.n} className={`border-b border-hairline last:border-0 ${i % 2 ? 'bg-ink-950' : ''}`}>
            <div className="container-luxe grid items-center gap-14 py-20 lg:grid-cols-2">
              <div className={`relative flex justify-center ${i % 2 ? 'lg:order-2' : ''}`}>
                <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/8 blur-3xl" />
                <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.9 }} className="w-3/5 max-w-xs">
                  {p.movement
                    ? <MovementVisual product={getProduct('aeon-noir')} className="h-full w-full drop-shadow-2xl" />
                    : <WatchVisual caseMetal={p.metal} dial={p.dial} className="h-full w-full drop-shadow-2xl" />}
                </motion.div>
              </div>
              <div className={i % 2 ? 'lg:order-1' : ''}>
                <div className="flex items-center gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-gold-500/30 text-gold-300"><p.Icon size={18} /></span>
                  <span className="font-serif text-4xl font-light text-gold-500/40">{p.n}</span>
                </div>
                <h3 className="mt-6 font-serif text-4xl font-light text-cream sm:text-5xl">{p.title}</h3>
                <p className="mt-5 max-w-lg text-pretty leading-relaxed text-muted">{p.text}</p>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* process */}
      <section className="py-24">
        <div className="container-luxe">
          <SectionHeading eyebrow="From Sketch to Wrist" title="Six stages, one obsession" align="center" className="mb-16" />
          <div className="grid gap-px overflow-hidden border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
            {process.map((s, i) => (
              <motion.div key={s.step} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: (i % 3) * 0.08 }} className="group bg-ink p-8 transition-colors hover:bg-surface">
                <span className="font-serif text-3xl font-light text-gold-gradient">{s.step}</span>
                <h3 className="mt-4 font-serif text-2xl font-light text-cream">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* stats */}
      <section className="border-y border-hairline py-20">
        <div className="container-luxe grid grid-cols-2 gap-10 text-center lg:grid-cols-4">
          {[
            { v: 1200, s: '+', l: 'Hours in a tourbillon' },
            { v: 9, s: '', l: 'Firings per enamel dial' },
            { v: 14, s: ' days', l: 'Of regulation, each piece' },
            { v: 100, s: '%', l: 'Made in Geneva' },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.08 }}>
              <p className="font-serif text-5xl font-light text-gold-gradient sm:text-6xl"><Counter to={s.v} suffix={s.s} /></p>
              <p className="mt-2 text-[0.62rem] uppercase tracking-luxe text-muted">{s.l}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* service quote + CTA */}
      <section className="py-24">
        <div className="container-luxe">
          <Reveal direction="up" className="mx-auto max-w-3xl text-center">
            <p className="font-serif text-3xl font-light italic leading-[1.3] text-cream sm:text-4xl">
              “We keep the parts, the tooling, and the knowledge to service any watch we have ever made. A movement built in 1974 can come home to the same atelier today.”
            </p>
            <p className="mt-6 text-[0.66rem] uppercase tracking-luxe text-muted">Aline Vaugirard · Chief Executive</p>
          </Reveal>
          <div className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/watches" className="btn-gold group">Explore the Collection <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></Link>
            <Link href="/journal" className="btn-outline">Read the Journal</Link>
          </div>
        </div>
      </section>
    </>
  );
}
