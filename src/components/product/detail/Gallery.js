'use client';

import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCw, ZoomIn, Share2, Heart, Maximize2 } from 'lucide-react';
import WatchVisual from '@/components/product/WatchVisual';
import MovementVisual from './MovementVisual';
import Badge from '@/components/ui/Badge';
import { useStore } from '@/context/StoreContext';
import { DIAL_LABELS } from './constants';
import { cn } from '@/lib/utils';

export default function Gallery({ product, dial, setDial }) {
  const { toggleWishlist, isWishlisted } = useStore();
  const [view, setView] = useState('front'); // front | back | 360
  const [zoom, setZoom] = useState(false);
  const [lens, setLens] = useState({ x: 50, y: 50 });
  const stageRef = useRef(null);
  const wished = isWishlisted(product.slug);

  const onMove = (e) => {
    const rect = stageRef.current.getBoundingClientRect();
    setLens({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const thumbs = [
    { key: 'front', label: 'Face' },
    { key: 'back', label: 'Movement' },
    { key: '360', label: '360°' },
  ];

  return (
    <div className="lg:sticky lg:top-32">
      <div className="flex flex-col-reverse gap-4 lg:flex-row">
        {/* thumbnails */}
        <div className="flex gap-3 lg:flex-col">
          {thumbs.map((t) => (
            <button
              key={t.key}
              onClick={() => { setView(t.key); setZoom(false); }}
              className={cn(
                'group relative grid h-20 w-20 shrink-0 place-items-center overflow-hidden border transition-all',
                view === t.key ? 'border-gold-500/60' : 'border-hairline hover:border-muted'
              )}
            >
              <div className="pointer-events-none h-full w-full p-2">
                {t.key === 'back' ? <MovementVisual product={product} /> : <WatchVisual product={product} dial={dial} />}
              </div>
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[0.5rem] uppercase tracking-wide text-muted">{t.label}</span>
            </button>
          ))}
          {/* dial variant swatches */}
          {product.dialOptions?.length > 1 && (
            <div className="mt-1 flex gap-2 lg:mt-2 lg:flex-col lg:items-center">
              {product.dialOptions.map((d) => (
                <button
                  key={d}
                  onClick={() => { setDial(d); setView('front'); }}
                  title={DIAL_LABELS[d] || d}
                  className={cn('h-7 w-7 rounded-full border-2 transition-all', dial === d ? 'scale-110 border-gold-400' : 'border-hairline')}
                  style={{ background: dialSwatch(d) }}
                />
              ))}
            </div>
          )}
        </div>

        {/* main stage */}
        <div className="relative flex-1">
          <div
            ref={stageRef}
            onMouseMove={view === 'front' && zoom ? onMove : undefined}
            className="relative aspect-square overflow-hidden border border-hairline bg-[radial-gradient(120%_120%_at_50%_30%,#1a1a1a_0%,#0d0d0d_65%)]"
          >
            <div className="grain absolute inset-0 opacity-30" />
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-2/3 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/8 blur-3xl" />

            {/* badges */}
            <div className="absolute left-5 top-5 z-10 flex flex-col gap-2">
              {product.badge && <Badge variant={product.badge}>{product.badge}</Badge>}
              {product.limited && <Badge variant="Limited">{product.limitedQty} pieces</Badge>}
            </div>

            {/* actions */}
            <div className="absolute right-5 top-5 z-10 flex flex-col gap-2">
              <button onClick={() => toggleWishlist(product.slug)} aria-label="Wishlist" className={cn('grid h-10 w-10 place-items-center border backdrop-blur-md transition-colors', wished ? 'border-gold-500/50 bg-gold-500/10 text-gold-300' : 'border-hairline bg-ink/40 text-muted hover:text-cream')}>
                <Heart size={16} fill={wished ? 'currentColor' : 'none'} />
              </button>
              <button aria-label="Share" className="grid h-10 w-10 place-items-center border border-hairline bg-ink/40 text-muted backdrop-blur-md transition-colors hover:text-cream">
                <Share2 size={16} />
              </button>
              {view === 'front' && (
                <button onClick={() => setZoom((v) => !v)} aria-label="Zoom" className={cn('grid h-10 w-10 place-items-center border backdrop-blur-md transition-colors', zoom ? 'border-gold-500/50 text-gold-300' : 'border-hairline bg-ink/40 text-muted hover:text-cream')}>
                  <ZoomIn size={16} />
                </button>
              )}
            </div>

            {/* content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={view + dial}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                className="absolute inset-0 flex items-center justify-center p-10 sm:p-16"
              >
                {view === 'front' && (
                  <div
                    className="h-full w-full transition-transform duration-200"
                    style={zoom ? { transform: `scale(2)`, transformOrigin: `${lens.x}% ${lens.y}%` } : undefined}
                  >
                    <WatchVisual product={product} dial={dial} animate className="h-full w-full drop-shadow-[0_40px_80px_rgba(0,0,0,0.6)]" />
                  </div>
                )}
                {view === 'back' && <MovementVisual product={product} className="h-full w-full drop-shadow-2xl" large />}
                {view === '360' && (
                  <motion.div
                    animate={{ rotateY: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                    style={{ transformStyle: 'preserve-3d' }}
                    className="h-full w-full"
                  >
                    <WatchVisual product={product} dial={dial} className="h-full w-full drop-shadow-2xl" />
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* view hint */}
            <div className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2">
              {view === '360' && (
                <span className="flex items-center gap-2 border border-hairline bg-ink/60 px-4 py-2 text-[0.6rem] uppercase tracking-wide2 text-gold-200 backdrop-blur">
                  <RotateCw size={12} className="animate-spin-slow" /> Rotating view
                </span>
              )}
              {view === 'front' && !zoom && (
                <span className="flex items-center gap-2 text-[0.6rem] uppercase tracking-wide2 text-muted/70">
                  <Maximize2 size={11} /> Tap zoom to inspect finishing
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function dialSwatch(key) {
  const map = {
    champagne: '#EAD6A8', black: '#1a1a1a', ivory: '#F1EBDD', slate: '#525860',
    silver: '#E9EDF0', blue: '#2F72AD', green: '#2E6E4C', charcoal: '#3A3D42', white: '#FAFAF6',
  };
  return map[key] || '#333';
}
