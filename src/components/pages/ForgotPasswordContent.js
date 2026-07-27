'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowLeft, MailCheck } from 'lucide-react';
import AuthShell from '@/components/auth/AuthShell';

export default function ForgotPasswordContent() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) return;
    setSent(true);
  };

  return (
    <AuthShell quote="Time is the one luxury that cannot be replaced. We are here to protect yours." product="aeon-solaire" accent="#4a4030">
      {!sent ? (
        <>
          <p className="eyebrow">No cause for concern</p>
          <h1 className="mt-4 font-serif text-4xl font-light text-cream sm:text-5xl">Reset your password</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Enter the email associated with your account and we will send a secure link to set a new password.
          </p>
          <form onSubmit={submit} className="mt-8 space-y-5">
            <label className="block">
              <span className="text-[0.62rem] uppercase tracking-wide2 text-muted">Email address</span>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="field-box mt-2" />
            </label>
            <button type="submit" className="btn-gold group w-full">
              Send Reset Link <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </button>
          </form>
          <Link href="/login" className="mt-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-cream">
            <ArrowLeft size={14} /> Back to sign in
          </Link>
        </>
      ) : (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <div className="grid h-16 w-16 place-items-center rounded-full border border-gold-500/30 bg-gold-500/5">
            <MailCheck size={26} className="text-gold-300" />
          </div>
          <h1 className="mt-8 font-serif text-4xl font-light text-cream sm:text-5xl">Check your inbox</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            If an account exists for <span className="text-cream">{email}</span>, a secure reset link is on its way. It expires in 30 minutes.
          </p>
          <button onClick={() => setSent(false)} className="btn-outline mt-8 w-full">Use a different email</button>
          <Link href="/login" className="mt-4 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-cream">
            <ArrowLeft size={14} /> Back to sign in
          </Link>
          <p className="mt-6 text-[0.68rem] text-muted/70">Didn’t receive it? Check your spam folder, or contact the concierge at concierge@aeterna.example.</p>
        </motion.div>
      )}
    </AuthShell>
  );
}
