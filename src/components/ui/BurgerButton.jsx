import { cn } from '../../utils/cn';

export default function BurgerButton({
  open = false,
  onClick,
  className,
  'aria-label': ariaLabel = 'Открыть меню',
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={open ? 'Закрыть меню' : ariaLabel}
      aria-expanded={open}
      className={cn(
        'group flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl',
        'border border-white/50 bg-surface/80 shadow-card backdrop-blur-xl',
        'transition-all duration-300 ease-out',
        'hover:-translate-y-0.5 hover:border-secondary/30 hover:shadow-glow',
        'hover:ring-2 hover:ring-warm/25',
        'active:scale-[0.98]',
        className,
      )}
    >
      <span className="relative flex h-4 w-5 flex-col justify-center">
        <span
          className={cn(
            'absolute block h-0.5 w-5 rounded-full bg-foreground transition-all duration-300 ease-out',
            open ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0',
          )}
        />
        <span
          className={cn(
            'block h-0.5 rounded-full bg-foreground transition-all duration-300 ease-out',
            open ? 'w-0 opacity-0' : 'w-5',
          )}
        />
        <span
          className={cn(
            'absolute block h-0.5 rounded-full bg-foreground transition-all duration-300 ease-out',
            open ? 'top-1/2 w-5 -translate-y-1/2 -rotate-45' : 'bottom-0 w-3.5',
          )}
        />
      </span>
    </button>
  );
}
