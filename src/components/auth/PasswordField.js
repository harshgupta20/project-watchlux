'use client';

import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function PasswordField({ label = 'Password', value, onChange, showStrength = false, placeholder = '••••••••' }) {
  const [show, setShow] = useState(false);

  const strength = (() => {
    if (!value) return 0;
    let s = 0;
    if (value.length >= 8) s++;
    if (/[A-Z]/.test(value)) s++;
    if (/[0-9]/.test(value)) s++;
    if (/[^A-Za-z0-9]/.test(value)) s++;
    return s;
  })();
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong'];

  return (
    <div>
      <label className="text-[0.62rem] uppercase tracking-wide2 text-muted">{label}</label>
      <div className="relative mt-2">
        <input
          type={show ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="field-box pr-12"
        />
        <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted transition-colors hover:text-cream">
          {show ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
      {showStrength && value && (
        <div className="mt-2 flex items-center gap-3">
          <div className="flex flex-1 gap-1">
            {[1, 2, 3, 4].map((i) => (
              <span key={i} className={cn('h-1 flex-1 rounded-full transition-colors', i <= strength ? (strength <= 1 ? 'bg-[#C0452F]' : strength <= 2 ? 'bg-gold-600' : 'bg-gold-400') : 'bg-surface-raised')} />
            ))}
          </div>
          <span className="text-[0.6rem] uppercase tracking-wide text-muted">{labels[strength]}</span>
        </div>
      )}
    </div>
  );
}
