'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Award, ArrowRight } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/motion/Reveal';
import TextReveal from '@/components/motion/TextReveal';
import Counter from '@/components/motion/Counter';
import WatchVisual from '@/components/product/WatchVisual';
import Newsletter from '@/components/commerce/Newsletter';
import { getProduct } from '@/data/products';
import { milestones, awards, site, maisonStats } from '@/data/site';

const values = [
  { title: 'Integrity of Craft', text: 'We finish surfaces no eye will see, because the watch knows. Honesty to the object is our first principle.' },
  { title: 'Restraint by Design', text: 'Anyone can add. We measure ourselves by what we choose to leave out — and where we choose to stop.' },
  { title: 'Built to Be Inherited', text: 'Every piece is engraved, ledgered, and serviceable for life. We build for the owner we will never meet.' },
];

const leadership = [
  { name: 'Aline Vaugirard', role: 'Chief Executive', dial: 'ivory', metal: 'rosegold' },
  { name: 'Henri Vaugirard II', role: 'Artistic Director', dial: 'champagne', metal: 'yellowgold' },
  { name: 'Élise Marchand', role: 'Head of Movement Design', dial: 'blue', metal: 'platinum' },
  { name: 'Sofia Neri', role: 'Master of Dials', dial: 'green', metal: 'steel' },
];

export default function AboutContent() {
  const hero = getProduct('heritage-1927');
  return (
    <>
      <PageHeader
        eyebrow="Since 1927 · Genève"
        title="A maison built by hand, and held by family."
        description="Four generations of watchmakers, one uninterrupted pursuit: to make objects worthy of being handed down."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'The Maison' }]}
      />

      {/* Origin story */}
      <section className="py-24">
        <div className="container-luxe grid items-center gap-16 lg:grid-cols-2">
          <div className="relative flex justify-center">
            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/10 blur-[90px]" />
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} className="w-3/5 max-w-xs animate-float">
              <WatchVisual product={hero} className="h-full w-full drop-shadow-2xl" />
            </motion.div>
          </div>
          <div>
            <Reveal direction="fade"><span className="eyebrow">The Beginning</span></Reveal>
            <TextReveal as="h2" text="It began in a Geneva attic." className="mt-5 font-serif text-4xl font-light leading-tight text-cream sm:text-5xl" />
            <Reveal direction="up" delay={0.1}>
              <p className="mt-6 text-pretty leading-relaxed text-muted">
                In 1927, Henri Vaugirard completed his first wristwatch by lamplight in a rented attic above the Rue du Rhône. He had no marketing, no investors, and no intention of building an empire — only a conviction that a watch should be honest, beautiful, and built to last a lifetime.
              </p>
            </Reveal>
            <Reveal direction="up" delay={0.2}>
              <p className="mt-4 text-pretty leading-relaxed text-muted">
                Nearly a century later, AETERNA remains in the same city and the same family. We have grown, but our founding refusal has not changed: nothing leaves Geneva until it is worthy of the name engraved upon it.
              </p>
            </Reveal>
            <Reveal direction="up" delay={0.3}>
              <div className="mt-8 flex gap-10">
                {maisonStats.slice(0, 3).map((s) => (
                  <div key={s.label}>
                    <p className="font-serif text-4xl font-light text-gold-gradient"><Counter to={s.value} suffix={s.suffix} /></p>
                    <p className="mt-1 text-[0.6rem] uppercase tracking-luxe text-muted">{s.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-hairline py-24">
        <div className="container-luxe">
          <SectionHeading eyebrow="What We Believe" title="Three principles, never negotiated." align="center" className="mb-16" />
          <div className="grid gap-px overflow-hidden border border-hairline bg-hairline md:grid-cols-3">
            {values.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }} className="bg-ink p-10">
                <span className="font-serif text-5xl font-light text-gold-500/40">0{i + 1}</span>
                <h3 className="mt-6 font-serif text-2xl font-light text-cream">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{v.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24">
        <div className="container-luxe">
          <SectionHeading eyebrow="The Chronology" title="A century of hours" className="mb-16" />
          <div className="relative">
            <div className="absolute left-0 top-2 hidden h-px w-full bg-hairline lg:block" />
            <div className="grid gap-10 lg:grid-cols-7 lg:gap-4">
              {milestones.map((m, i) => (
                <motion.div key={m.year} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} className="relative lg:pr-4">
                  <span className="absolute -top-0.5 left-0 hidden h-4 w-4 rounded-full border border-gold-500/60 bg-ink lg:block" />
                  <div className="border-l border-hairline pl-5 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-6">
                    <p className="font-serif text-3xl font-light text-gold-gradient">{m.year}</p>
                    <p className="mt-2 text-sm text-cream">{m.title}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{m.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="border-t border-hairline py-24">
        <div className="container-luxe">
          <SectionHeading eyebrow="The Hands Behind the Hours" title="Custodians of the maison" align="center" className="mb-16" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {leadership.map((p, i) => (
              <motion.div key={p.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.08 }} className="group border border-hairline bg-gradient-to-b from-surface to-ink p-6 text-center transition-colors hover:border-gold-500/30">
                <div className="relative mx-auto h-32 w-32">
                  <div className="absolute inset-0 rounded-full bg-gold-500/5 blur-xl" />
                  <WatchVisual caseMetal={p.metal} dial={p.dial} style="dress" className="h-full w-full" />
                </div>
                <h3 className="mt-5 font-serif text-xl font-light text-cream">{p.name}</h3>
                <p className="mt-1 text-[0.62rem] uppercase tracking-luxe text-gold-300/80">{p.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section id="awards" className="scroll-mt-32 border-t border-hairline py-24">
        <div className="container-luxe">
          <SectionHeading eyebrow="Recognition" title="Awards &amp; Distinctions" description="We do not make watches for prizes — but we are honoured when the craft is seen." className="mb-14" />
          <div className="space-y-px border border-hairline bg-hairline">
            {awards.map((a, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} className="group flex items-center gap-6 bg-ink p-6 transition-colors hover:bg-surface">
                <span className="font-serif text-2xl font-light text-gold-gradient">{a.year}</span>
                <Award size={18} className="text-gold-400" />
                <div className="flex-1">
                  <p className="text-cream">{a.title}</p>
                  <p className="text-xs text-muted">{a.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-32 border-t border-hairline py-24">
        <div className="container-luxe grid gap-16 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Visit or Write</span>
            <h2 className="mt-5 font-serif text-4xl font-light text-cream sm:text-5xl">The Geneva Salon</h2>
            <p className="mt-5 max-w-md text-pretty leading-relaxed text-muted">
              By appointment, our salon on the Rue du Rhône offers an unhurried audience with the collection — and the movements that power it.
            </p>
            <div className="mt-8 space-y-4 text-sm text-muted">
              <p className="flex items-center gap-3"><MapPin size={16} className="text-gold-400" /> {site.address}</p>
              <p className="flex items-center gap-3"><Phone size={16} className="text-gold-400" /> {site.phone}</p>
              <p className="flex items-center gap-3"><Mail size={16} className="text-gold-400" /> {site.email}</p>
            </div>
            <div className="mt-8">
              <p className="text-[0.66rem] uppercase tracking-luxe text-cream/70">Join the Cercle Privé</p>
              <div className="mt-3 max-w-sm"><Newsletter compact /></div>
            </div>
          </div>

          <div className="border border-hairline bg-surface/40 p-8">
            <h3 className="font-serif text-2xl font-light text-cream">Book a private appointment</h3>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <input placeholder="First name" className="field-box" />
              <input placeholder="Last name" className="field-box" />
            </div>
            <input placeholder="Email address" className="field-box mt-4" />
            <input placeholder="Phone (optional)" className="field-box mt-4" />
            <select className="field-box mt-4 text-muted">
              <option>Preferred format — Virtual</option>
              <option>Preferred format — Geneva salon</option>
            </select>
            <textarea placeholder="Which pieces would you like to see?" rows={3} className="field-box mt-4 resize-none" />
            <button className="btn-gold group mt-5 w-full">Request Appointment <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></button>
            <p className="mt-3 text-center text-[0.66rem] text-muted/70">A maison advisor will respond within one business day.</p>
          </div>
        </div>
      </section>
    </>
  );
}
