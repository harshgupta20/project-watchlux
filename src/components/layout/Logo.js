import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function Logo({ className = '', mark = true, onClick }) {
  return (
    <Link href="/" onClick={onClick} className={cn('group inline-flex items-center gap-3', className)} aria-label="AETERNA home">
      {mark && (
        <span className="relative grid h-8 w-8 place-items-center">
          <svg viewBox="0 0 40 40" className="h-8 w-8">
            <circle cx="20" cy="20" r="18" fill="none" stroke="url(#lg)" strokeWidth="1" opacity="0.8" />
            <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-gold-500/30" />
            <path d="M20 5 L20 20 L30 26" stroke="url(#lg)" strokeWidth="1.4" strokeLinecap="round" fill="none" />
            <circle cx="20" cy="20" r="1.6" fill="#C6A05B" />
            <defs>
              <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#E4CE9E" />
                <stop offset="100%" stopColor="#B88A44" />
              </linearGradient>
            </defs>
          </svg>
        </span>
      )}
      <span className="font-serif text-xl font-medium uppercase tracking-[0.32em] text-cream transition-colors duration-500 group-hover:text-gold-100">
        Aeterna
      </span>
    </Link>
  );
}
