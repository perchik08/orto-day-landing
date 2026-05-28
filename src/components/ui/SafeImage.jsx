import { useState } from 'react';
import { cn } from '../../utils/cn';

const HERO_FALLBACKS = {
  '/images/hero/hero-main.jpg': ['/images/hero/hero_block.png'],
  '/images/hero/hero-specialist.jpg': ['/images/hero/hero_block.png'],
  '/images/hero/mobile-prosthetics.jpg': ['/images/hero/hero_block.png'],
};

function getFallbackChain(src) {
  const chain = [src];
  if (src.endsWith('.jpg')) {
    chain.push(src.replace('.jpg', '.png'));
  }
  if (HERO_FALLBACKS[src]) {
    chain.push(...HERO_FALLBACKS[src]);
  }
  return [...new Set(chain)];
}

export default function SafeImage({
  src,
  alt,
  className,
  imgClassName,
  fallbackClassName,
}) {
  const chain = getFallbackChain(src);
  const [index, setIndex] = useState(0);
  const failed = index >= chain.length;

  if (failed) {
    return (
      <div
        className={cn(
          'image-fallback flex items-center justify-center',
          className,
          fallbackClassName,
        )}
        role="img"
        aria-label={alt}
      >
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_20%,#1F7A6D22,transparent_50%)]" />
      </div>
    );
  }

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
