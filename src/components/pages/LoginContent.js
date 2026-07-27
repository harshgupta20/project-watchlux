'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Check } from 'lucide-react';
import AuthShell from '@/components/auth/AuthShell';
import PasswordField from '@/components/auth/PasswordField';
import { cn } from '@/lib/utils';

export default function LoginContent() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => router.push('/account'), 900);
  };

  return (
    <AuthShell quote="The right watch does not tell you the time. It tells you who you are." product="aeon-noir" accent="#4a4030">
      <p className="eyebrow">Welcome back</p>
      <h1 className="mt-4 font-serif text-4xl font-light text-cream sm:text-5xl">Sign in</h1>
      <p className="mt-3 text-sm text-muted">Access your orders, wishlist, and the Cercle Privé.</p>

      <form onSubmit={submit} className="mt-8 space-y-5">
        <label className="block">
          <span className="text-[0.62rem] uppercase tracking-wide2 text-muted">Email address</span>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="field-box mt-2" />
        </label>

        <PasswordField value={password} onChange={(e) => setPassword(e.target.value)} />

        <div className="flex items-center justify-between">
          <button type="button" onClick={() => setRemember((v) => !v)} className="flex items-center gap-2.5 text-sm text-muted">
            <span className={cn('grid h-4 w-4 place-items-center border transition-colors', remember ? 'border-gold-400 bg-gold-500/20' : 'border-hairline')}>{remember && <Check size={11} className="text-gold-200" />}</span>
            Remember me
          </button>
          <Link href="/forgot-password" className="text-sm text-gold-300 transition-colors hover:text-gold-100">Forgot password?</Link>
        </div>

        <button type="submit" disabled={loading} className="btn-gold group w-full">
          {loading ? 'Signing in…' : <>Sign In <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></>}
        </button>
      </form>

      <div className="my-8 flex items-center gap-4">
        <span className="h-px flex-1 bg-hairline" />
        <span className="text-[0.6rem] uppercase tracking-luxe text-muted">or</span>
        <span className="h-px flex-1 bg-hairline" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button className="btn-outline">Apple</button>
        <button className="btn-outline">Google</button>
      </div>

      <p className="mt-8 text-center text-sm text-muted">
        New to the maison?{' '}
        <Link href="/register" className="text-gold-300 transition-colors hover:text-gold-100">Create an account</Link>
      </p>
    </AuthShell>
  );
}
