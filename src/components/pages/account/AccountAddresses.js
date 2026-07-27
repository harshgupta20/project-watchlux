'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, MapPin, Pencil, Trash2, Check, Star, X } from 'lucide-react';
import AccountShell from '@/components/account/AccountShell';
import { addresses as seed } from '@/data/account';
import { cn } from '@/lib/utils';

export default function AccountAddresses() {
  const [list, setList] = useState(seed);
  const [adding, setAdding] = useState(false);

  const makeDefault = (id) => setList((l) => l.map((a) => ({ ...a, default: a.id === id })));
  const remove = (id) => setList((l) => l.filter((a) => a.id !== id));

  return (
    <AccountShell title="Addresses" description="Where your timepieces travel. Deliveries are always insured and signature-required.">
      <div className="grid gap-5 sm:grid-cols-2">
        {list.map((a, i) => (
          <motion.div key={a.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className={cn('relative border p-6', a.default ? 'border-gold-500/40 bg-gold-500/5' : 'border-hairline')}>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-[0.62rem] uppercase tracking-luxe text-gold-300/80"><MapPin size={13} /> {a.label}</span>
              {a.default && <span className="flex items-center gap-1 text-[0.58rem] uppercase tracking-wide2 text-gold-200"><Star size={11} fill="currentColor" /> Default</span>}
            </div>
            <div className="mt-4 space-y-0.5 text-sm text-cream/90">
              <p className="text-cream">{a.name}</p>
              <p>{a.line1}</p>
              {a.line2 && <p>{a.line2}</p>}
              <p>{a.city}, {a.postcode}</p>
              <p>{a.country}</p>
              <p className="pt-1 text-muted">{a.phone}</p>
            </div>
            <div className="mt-5 flex items-center gap-4 border-t border-hairline pt-4 text-[0.66rem] uppercase tracking-wide2">
              <button className="flex items-center gap-1.5 text-muted hover:text-cream"><Pencil size={12} /> Edit</button>
              {!a.default && <button onClick={() => makeDefault(a.id)} className="flex items-center gap-1.5 text-muted hover:text-gold-200"><Check size={12} /> Set default</button>}
              {!a.default && <button onClick={() => remove(a.id)} className="flex items-center gap-1.5 text-muted hover:text-[#e08a7a]"><Trash2 size={12} /> Remove</button>}
            </div>
          </motion.div>
        ))}

        {/* add card */}
        <button onClick={() => setAdding(true)} className="group flex min-h-[220px] flex-col items-center justify-center gap-3 border border-dashed border-hairline p-6 text-muted transition-colors hover:border-gold-500/40 hover:text-gold-200">
          <span className="grid h-12 w-12 place-items-center rounded-full border border-hairline transition-colors group-hover:border-gold-500/40"><Plus size={20} /></span>
          <span className="text-[0.68rem] uppercase tracking-wide2">Add a new address</span>
        </button>
      </div>

      {/* add form modal */}
      <AnimatePresence>
        {adding && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setAdding(false)} className="fixed inset-0 z-[95] bg-ink/80 backdrop-blur-md" />
            <div className="fixed inset-0 z-[96] flex items-center justify-center p-4">
              <motion.div initial={{ opacity: 0, scale: 0.96, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} className="w-full max-w-lg border border-hairline bg-ink-900 p-8">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl font-light text-cream">Add address</h3>
                  <button onClick={() => setAdding(false)} aria-label="Close" className="text-muted hover:text-cream"><X size={20} /></button>
                </div>
                <div className="mt-6 space-y-4">
                  <input placeholder="Label (e.g. Residence)" className="field-box" />
                  <input placeholder="Full name" className="field-box" />
                  <input placeholder="Address line 1" className="field-box" />
                  <input placeholder="Address line 2 (optional)" className="field-box" />
                  <div className="grid grid-cols-3 gap-3">
                    <input placeholder="City" className="field-box" />
                    <input placeholder="Postcode" className="field-box" />
                    <input placeholder="Country" className="field-box" />
                  </div>
                  <input placeholder="Phone" className="field-box" />
                </div>
                <div className="mt-6 flex gap-3">
                  <button onClick={() => setAdding(false)} className="btn-gold flex-1">Save address</button>
                  <button onClick={() => setAdding(false)} className="btn-ghost">Cancel</button>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </AccountShell>
  );
}
