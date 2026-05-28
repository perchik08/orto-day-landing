import { motion } from 'framer-motion';
import ImageReveal from '../ui/ImageReveal';
import Button from '../ui/Button';
import { scrollToSection } from '../../utils/scrollTo';
import { StaggerItem } from '../ui/AnimateIn';
import { cn } from '../../utils/cn';

const BADGE_STYLES = {
  standard: 'bg-teal-soft text-primary border-primary/15',
  tech: 'bg-blue-soft text-blue-dark border-secondary/15',
  warm: 'bg-peach-soft text-graphite border-warm/25',
};

export default function ProductCard({ product, variant = 'standard' }) {
  const isWarm = variant === 'special';
  const badgeLabel = isWarm ? 'Особое решение' : 'Протезирование';
  const badgeStyle = isWarm ? BADGE_STYLES.warm : variant === 'tech' ? BADGE_STYLES.tech : BADGE_STYLES.standard;

  return (
    <StaggerItem
      as={motion.article}
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-card-sm border border-border shadow-card transition-all duration-300',
        'hover:-translate-y-1 hover:border-secondary/30 hover:shadow-card-hover',
        isWarm ? 'bg-amber-soft/30' : 'bg-teal-soft/20',
      )}
    >
      <div className="relative h-48 sm:h-52">
        <ImageReveal
          src={product.image}
          alt={product.title}
          className="h-full w-full"
        />
        <span
          className={cn(
            'absolute left-4 top-4 rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-sm',
            badgeStyle,
          )}
        >
          {badgeLabel}
        </span>
      </div>
      <div className="flex flex-1 flex-col bg-surface/90 p-5 backdrop-blur-sm md:p-6">
        <h3 className="text-lg font-bold text-foreground">{product.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {product.description}
        </p>
        <Button
          variant="ghost"
          className="mt-4 w-fit px-0"
          onClick={() => scrollToSection('#consultation')}
        >
          Получить консультацию →
        </Button>
      </div>
    </StaggerItem>
  );
}
