import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../utils/cn';

const EASE = [0.22, 1, 0.36, 1];

const VARIANT_CONFIG = {
  default: {
    hidden: { opacity: 0, y: 48, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  slideLeft: {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0 },
  },
  slideRight: {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0 },
  },
  spotlight: {
    hidden: { opacity: 0, y: 48, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
};

export default function AnimatedSection({
  children,
  className,
  delay = 0,
  id,
  variant = 'default',
}) {
  const reduce = useReducedMotion();
  const config = VARIANT_CONFIG[variant] ?? VARIANT_CONFIG.default;

  if (reduce) {
    return (
      <div id={id} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      id={id}
      className={cn('relative', className)}
      initial={config.hidden}
      whileInView={config.visible}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {variant === 'spotlight' && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1, delay: delay + 0.1 }}
        >
          <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-primary/20 blur-[90px]" />
          <div className="absolute -right-10 top-1/4 h-56 w-56 rounded-full bg-secondary/15 blur-[80px]" />
          <div
            className="absolute inset-0 opacity-60"
            style={{
              background:
                'radial-gradient(circle at 50% 0%, rgba(31,122,109,0.08), transparent 55%)',
            }}
          />
        </motion.div>
      )}
      {children}
    </motion.div>
  );
}
