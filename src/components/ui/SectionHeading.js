import TextReveal from '@/components/motion/TextReveal';
import Reveal from '@/components/motion/Reveal';
import { cn } from '@/lib/utils';

export default function SectionHeading({ eyebrow, title, description, align = 'left', className = '', titleClass = '' }) {
  return (
    <div className={cn(align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl', className)}>
      {eyebrow && (
        <Reveal direction="fade">
          <span className={cn('eyebrow', align === 'center' && 'justify-center')}>{eyebrow}</span>
        </Reveal>
      )}
      <TextReveal
        as="h2"
        text={title}
        delay={0.05}
        className={cn('mt-5 font-serif text-4xl font-light leading-[1.05] text-cream sm:text-5xl lg:text-6xl', titleClass)}
      />
      {description && (
        <Reveal direction="up" delay={0.15}>
          <p className={cn('mt-6 text-pretty text-sm leading-relaxed text-muted sm:text-base', align === 'center' && 'mx-auto')}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
