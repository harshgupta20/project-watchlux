import { cn } from '@/lib/utils';

const styles = {
  New: 'border-gold-500/40 text-gold-200 bg-gold-500/5',
  Bestseller: 'border-cream/15 text-cream/80 bg-cream/5',
  Limited: 'border-gold-400/60 text-gold-100 bg-gradient-to-r from-gold-500/20 to-transparent',
  Sale: 'border-[#C0452F]/50 text-[#e08a7a] bg-[#C0452F]/10',
};

export default function Badge({ children, variant = 'New', className = '' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 border px-3 py-1 text-[0.6rem] font-medium uppercase tracking-luxe backdrop-blur-sm',
        styles[variant] || styles.New,
        className
      )}
    >
      {variant === 'Limited' && <span className="h-1 w-1 rounded-full bg-gold-300" />}
      {children}
    </span>
  );
}
