import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Stars({ rating = 0, size = 14, className = '', showValue = false }) {
  const full = Math.floor(rating);
  const frac = rating - full;
  return (
    <span className={cn('inline-flex items-center gap-1', className)}>
      <span className="inline-flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => {
          const fill = i < full ? 1 : i === full ? frac : 0;
          return (
            <span key={i} className="relative inline-block" style={{ width: size, height: size }}>
              <Star size={size} className="absolute inset-0 text-gold-500/25" strokeWidth={1.5} />
              <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <Star size={size} className="text-gold-400" fill="currentColor" strokeWidth={1.5} />
              </span>
            </span>
          );
        })}
      </span>
      {showValue && <span className="ml-1 text-xs text-muted">{rating.toFixed(1)}</span>}
    </span>
  );
}
