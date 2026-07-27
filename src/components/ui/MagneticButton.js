'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { cn } from '@/lib/utils';

// A button/link with subtle magnetic pull toward the cursor.
export default function MagneticButton({
  children,
  href,
  onClick,
  variant = 'gold',
  className = '',
  strength = 0.35,
  type = 'button',
  disabled = false,
  ...rest
}) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setPos({ x, y });
  };
  const reset = () => setPos({ x: 0, y: 0 });

  const variantClass = variant === 'gold' ? 'btn-gold' : variant === 'outline' ? 'btn-outline' : 'btn-ghost';

  const inner = (
    <motion.span
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 200, damping: 15, mass: 0.2 }}
      className={cn(variantClass, 'group overflow-hidden', className)}
    >
      {variant === 'gold' && (
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 ease-luxe group-hover:translate-x-full" />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </motion.span>
  );

  if (href) {
    return (
      <Link href={href} onClick={onClick} className="inline-flex" {...rest}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className="inline-flex disabled:opacity-40" {...rest}>
      {inner}
    </button>
  );
}
