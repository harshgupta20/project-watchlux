'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Check } from 'lucide-react';
import AuthShell from '@/components/auth/AuthShell';
import PasswordField from '@/components/auth/PasswordField';
import { cn } from '@/lib/utils';

const perks = ['Track orders & service history', 'Private previews before release', 'Save wishlists across devices'];

export default function RegisterContent() {
  const router = useRouter();
  const [form, setForm] = useState({ first: '', last: '', email: '', password: '' });
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!agree) return;
    setLoading(true);
    setTimeout(() => router.push('/account'), 1000);
  };

  return (
    <AuthShell quote="Every AETERNA is engraved, ledgered, and built for the owner we will never meet." product="celestial-astral" accent="#5B4A8A">
      <p className="eyebrow">Join the Cercle Privé</p>
      <h1 className="mt-4 font-serif text-4xl font-light text-cream sm:text-5xl">Create your account</h1>

      <ul className="mt-5 space-y-2">
        {perks.map((p) => (
          <li key={p} className="flex items-center gap-2.5 text-sm text-muted">
            <Check size={14} className="text-gold-400" /> {p}
          </li>
        ))}
      </ul>

      <form onSubmit={submit} className="mt-8 space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <label className="block">
            <span className="text-[0.62rem] uppercase tracking-wide2 text-muted">First name</span>
            <input required value={form.first} onChange={set('first')} placeholder="Alexander" className="field-box mt-2" />
          </label>
          <label className="block">
            <span className="text-[0.62rem] uppercase tracking-wide2 text-muted">Last name</span>
            <input required value={form.last} onChange={set('last')} placeholder="Whitmore" className="field-box mt-2" />
          </label>
        </div>
        <label className="block">
          <span className="text-[0.62rem] uppercase tracking-wide2 text-muted">Email address</span>
          <input type="email" required value={form.email} onChange={set('email')} placeholder="you@example.com" className="field-box mt-2" />
        </label>
        <PasswordField value={form.password} onChange={set('password')} showStrength label="Create a password" />

        <button type="button" onClick={() => setAgree((v) => !v)} className="flex items-start gap-2.5 text-left text-sm text-muted">
          <span className={cn('mt-0.5 grid h-4 w-4 shrink-0 place-items-center border transition-colors', agree ? 'border-gold-400 bg-gold-500/20' : 'border-hairline')}>{agree && <Check size={11} className="text-gold-200" />}</span>
          I agree to the maison’s Terms of Service and Privacy Policy, and consent to being contacted about my account.
        </button>

        <button type="submit" disabled={loading || !agree} className="btn-gold group w-full">
          {loading ? 'Creating account…' : <>Create Account <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></>}
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-muted">
        Already a member?{' '}
        <Link href="/login" className="text-gold-300 transition-colors hover:text-gold-100">Sign in</Link>
      </p>
    </AuthShell>
  );
}
