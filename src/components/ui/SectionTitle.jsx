import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      variants={fadeUp}
      className={cn(
        'mb-10 md:mb-12',
        align === 'center' && 'text-center mx-auto max-w-3xl',
        className,
      )}
    >
      {eyebrow && (
        <p className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide">
          <span
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-primary to-secondary"
            aria-hidden
          />
          <span className="text-secondary">{eyebrow}</span>
        </p>
      )}
      <h2
        data-section-title
        className="text-2xl font-bold leading-tight text-foreground transition-colors sm:text-3xl lg:text-4xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
