'use client';

import { motion } from 'framer-motion';

// Word-by-word rise-and-blur reveal for editorial headlines.
export default function TextReveal({ text, className = '', as = 'h2', delay = 0, stagger = 0.045 }) {
  const words = String(text).split(' ');
  const MotionTag = motion[as] || motion.h2;

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={{ hidden: {}, show: { transition: { delayChildren: delay, staggerChildren: stagger } } }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-top" aria-hidden>
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '110%', opacity: 0, filter: 'blur(6px)' },
              show: { y: '0%', opacity: 1, filter: 'blur(0px)' },
            }}
            transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
          >
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
