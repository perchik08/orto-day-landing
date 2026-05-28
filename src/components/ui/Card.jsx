import { cn } from '../../utils/cn';

export default function Card({ children, className, hover = false, ...props }) {
  return (
    <div
      className={cn(
        'rounded-card-sm border border-border bg-surface p-6 shadow-card',
        hover &&
          'transition-all duration-300 hover:-translate-y-1 hover:border-secondary/25 hover:shadow-card-hover',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
