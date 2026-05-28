import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../utils/cn';

const HERO_FALLBACKS = {
  '/images/hero/hero-main.jpg': ['/images/hero/hero_block.png'],
  '/images/hero/hero-specialist.jpg': ['/images/hero/hero_block.png'],
  '/images/hero/mobile-prosthetics.jpg': ['/images/hero/hero_block.png'],
};

function getFallbackChain(src) {
  if (!src) return [];
  const chain = [src];
  if (src.endsWith('.jpg')) chain.push(src.replace('.jpg', '.png'));
  if (HERO_FALLBACKS[src]) chain.push(...HERO_FALLBACKS[src]);
  return [...new Set(chain)];
}

export default function ImageReveal({
  src,
  alt = '',
  className,
  imgClassName,
  reveal = true,
}) {
  const reduce = useReducedMotion();
  const chain = getFallbackChain(src);
  const [index, setIndex] = useState(0);
  const failed = !chain.length || index >= chain.length;

  if (failed) {
    return (
      <div
        className={cn('image-fallback relative overflow-hidden', className)}
        role="img"
        aria-label={alt}
      />
    );
  }

  if (reduce || !reveal) {
    return (
      <div className={cn('relative overflow-hidden', className)}>
        <img
          src={chain[index]}
          alt={alt}
          className={cn('h-full w-full object-cover', imgClassName)}
          loading="lazy"
          onError={() => setIndex((i) => i + 1)}
        />
      </div>
    );
  }

  return (
    <motion.div
      className={cn('group relative overflow-hidden', className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.div
        variants={{
          hidden: { scaleX: 1 },
          visible: { scaleX: 0 },
        }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-10 origin-left bg-background-alt"
        aria-hidden
      />
      <motion.div
        variants={{
          hidden: { opacity: 0, scale: 1.04 },
          visible: { opacity: 1, scale: 1 },
        }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className="h-full w-full"
      >
        <img
          src={chain[index]}
          alt={alt}
          className={cn(
            'h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]',
            imgClassName,
          )}
          loading="lazy"
          onError={() => setIndex((i) => i + 1)}
        />
      </motion.div>
    </motion.div>
  );
}
