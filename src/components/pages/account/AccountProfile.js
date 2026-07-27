'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Plus, Trash2, Star, Bell, Check } from 'lucide-react';
import AccountShell from '@/components/account/AccountShell';
import PasswordField from '@/components/auth/PasswordField';
import { account, savedCards } from '@/data/account';
import { cn } from '@/lib/utils';

function Card({ title, children, action }) {
  return (
    <div className="border border-hairline">
      <div className="flex items-center justify-between border-b border-hairline p-6">
        <h3 className="font-serif text-xl font-light text-cream">{title}</h3>
        {action}
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}

function Field({ label, defaultValue, type = 'text', className = '' }) {
  return (
    <label className={cn('block', className)}>
      <span className="text-[0.62rem] uppercase tracking-wide2 text-muted">{label}</span>
      <input type={type} defaultValue={defaultValue} className="field-box mt-2" />
    </label>
  );
}

const prefs = [
  { key: 'orders', label: 'Order & delivery updates', desc: 'Status changes, dispatch, and delivery.', on: true },
  { key: 'previews', label: 'Private previews', desc: 'New releases before they are public.', on: true },
  { key: 'journal', label: 'The Maison Letter', desc: 'Monthly stories from the atelier.', on: true },
  { key: 'service', label: 'Service reminders', desc: 'When a timepiece is due for care.', on: false },
];

export default function AccountProfile() {
  const [pw, setPw] = useState({ current: '', next: '' });
  const [toggles, setToggles] = useState(Object.fromEntries(prefs.map((p) => [p.key, p.on])));
  const [cards, setCards] = useState(savedCards);

  return (
    <AccountShell title="Profile & Security" description="Manage your personal details, security, payment methods, and how we reach you.">
      <div className="space-y-6">
        {/* personal */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <Card title="Personal Details" action={<button className="btn-outline px-4 py-2 text-[0.62rem]">Save changes</button>}>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="First name" defaultValue={account.firstName} />
              <Field label="Last name" defaultValue="Whitmore" />
              <Field label="Email address" defaultValue={account.email} type="email" className="sm:col-span-2" />
              <Field label="Phone" defaultValue="+44 20 7555 0198" type="tel" />
              <Field label="Date of birth" defaultValue="1984-03-12" type="date" />
            </div>
          </Card>
        </motion.div>

        {/* security */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <Card title="Security" action={<button className="btn-outline px-4 py-2 text-[0.62rem]">Update password</button>}>
            <div className="grid gap-4 sm:max-w-md">
              <PasswordField label="Current password" value={pw.current} onChange={(e) => setPw((p) => ({ ...p, current: e.target.value }))} />
              <PasswordField label="New password" value={pw.next} onChange={(e) => setPw((p) => ({ ...p, next: e.target.value }))} showStrength />
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-hairline pt-6">
              <div>
                <p className="text-sm text-cream">Two-factor authentication</p>
                <p className="text-xs text-muted">Add an extra layer of security to your account.</p>
              </div>
              <button className="btn-outline px-4 py-2 text-[0.62rem]">Enable</button>
            </div>
          </Card>
        </motion.div>

        {/* payment methods */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card title="Saved Cards" action={<button className="flex items-center gap-1.5 text-[0.66rem] uppercase tracking-wide2 text-gold-300 hover:text-gold-100"><Plus size={13} /> Add card</button>}>
            <div className="space-y-3">
              {cards.map((c) => (
                <div key={c.id} className={cn('flex items-center gap-4 border p-4', c.default ? 'border-gold-500/40 bg-gold-500/5' : 'border-hairline')}>
                  <div className="grid h-10 w-14 place-items-center border border-hairline bg-surface text-[0.6rem] font-semibold uppercase tracking-wide text-gold-200">{c.brand}</div>
                  <div className="flex-1">
                    <p className="text-sm text-cream">•••• •••• •••• {c.last4}</p>
                    <p className="text-[0.62rem] uppercase tracking-wide text-muted">{c.holder} · Exp {c.exp}</p>
                  </div>
                  {c.default ? (
                    <span className="flex items-center gap-1 text-[0.58rem] uppercase tracking-wide2 text-gold-200"><Star size={11} fill="currentColor" /> Default</span>
                  ) : (
                    <button onClick={() => setCards((l) => l.map((x) => ({ ...x, default: x.id === c.id })))} className="text-[0.62rem] uppercase tracking-wide2 text-muted hover:text-gold-200">Set default</button>
                  )}
                  {!c.default && <button onClick={() => setCards((l) => l.filter((x) => x.id !== c.id))} aria-label="Remove" className="text-muted hover:text-[#e08a7a]"><Trash2 size={14} /></button>}
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* notifications */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <Card title="Notification Preferences">
            <div className="space-y-1">
              {prefs.map((p) => (
                <div key={p.key} className="flex items-center justify-between gap-4 border-b border-hairline py-4 last:border-0">
                  <div className="flex items-start gap-3">
                    <Bell size={15} className="mt-0.5 text-gold-400" />
                    <div>
                      <p className="text-sm text-cream">{p.label}</p>
                      <p className="text-xs text-muted">{p.desc}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setToggles((t) => ({ ...t, [p.key]: !t[p.key] }))}
                    className={cn('relative h-6 w-11 shrink-0 rounded-full transition-colors', toggles[p.key] ? 'bg-gold-gradient' : 'bg-surface-raised')}
                    aria-label={`Toggle ${p.label}`}
                  >
                    <motion.span layout className={cn('absolute top-0.5 h-5 w-5 rounded-full bg-ink shadow', toggles[p.key] ? 'right-0.5' : 'left-0.5')} />
                  </button>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </AccountShell>
  );
}
