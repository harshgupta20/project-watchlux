'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';

export default function Newsletter({ compact = false }) {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) return;
    setDone(true);
    setTimeout(() => {
      setDone(false);
      setEmail('');
    }, 3200);
  };

  return (
    <form onSubmit={submit} className="relative">
      <div className="flex items-center border-b border-hairline focus-within:border-gold-500">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          className="flex-1 bg-transparent py-3 text-sm text-cream placeholder:text-muted/60 outline-none"
          aria-label="Email address"
        />
        <button type="submit" aria-label="Subscribe" className="grid h-10 w-10 place-items-center text-gold-300 transition-colors hover:text-gold-100">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.span key="c" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                <Check size={18} />
              </motion.span>
            ) : (
              <motion.span key="a" initial={{ x: -6, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ opacity: 0 }}>
                <ArrowRight size={18} />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
      <AnimatePresence>
        {done && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute mt-2 text-xs text-gold-200"
          >
            Welcome to the maison. Check your inbox.
          </motion.p>
        )}
      </AnimatePresence>
      {!compact && !done && (
        <p className="mt-3 text-[0.68rem] leading-relaxed text-muted/70">
          Private previews, new releases, and the occasional letter from Geneva. Unsubscribe anytime.
        </p>
      )}
    </form>
  );
}
