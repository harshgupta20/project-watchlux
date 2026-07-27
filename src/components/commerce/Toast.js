'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function Toast() {
  const { toast, setToast } = useStore();

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast, setToast]);

  return (
    <div className="pointer-events-none fixed bottom-6 left-1/2 z-[110] -translate-x-1/2">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
            className="glass flex items-center gap-3 px-5 py-3.5 shadow-lift"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-gold-gradient text-ink">
              <Check size={14} strokeWidth={2.5} />
            </span>
            <span className="text-sm text-cream">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
