'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { CalendarClock, ArrowRight, Video, MapPin } from 'lucide-react';
import Reveal from '@/components/motion/Reveal';

export default function AppointmentCTA() {
  return (
    <section className="py-24">
      <div className="container-luxe">
        <Reveal direction="up">
          <div className="relative overflow-hidden border border-hairline bg-gradient-to-br from-surface via-ink to-ink p-10 text-center lg:p-20">
            <div className="grain absolute inset-0 opacity-25" />
            <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-[40rem] -translate-x-1/2 rounded-full bg-gold-500/10 blur-[100px]" />

            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
              className="relative mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold-500/30 bg-gold-500/5"
            >
              <CalendarClock size={26} className="text-gold-300" />
            </motion.div>

            <h2 className="relative mt-8 font-serif text-4xl font-light leading-tight text-cream sm:text-5xl lg:text-6xl">
              A private audience with <br className="hidden sm:block" /> the <span className="text-gold-gradient">maison</span>.
            </h2>
            <p className="relative mx-auto mt-6 max-w-lg text-pretty leading-relaxed text-muted">
              Book an unhurried consultation with a maison advisor — virtually, or in our Geneva salon. Discover the movements up close and find the piece meant to be handed down.
            </p>

            <div className="relative mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/about#contact" className="btn-gold group">
                Book an Appointment <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <div className="flex items-center gap-6 text-[0.68rem] uppercase tracking-wide2 text-muted">
                <span className="flex items-center gap-2"><Video size={14} className="text-gold-400" /> Virtual</span>
                <span className="flex items-center gap-2"><MapPin size={14} className="text-gold-400" /> In salon</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
