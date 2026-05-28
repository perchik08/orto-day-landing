import { cn } from '../../utils/cn';

const sizes = {
  sm: { img: 'h-9 w-9', title: 'text-base', tagline: 'text-[10px]' },
  md: { img: 'h-11 w-11 sm:h-12 sm:w-12', title: 'text-lg lg:text-xl', tagline: 'text-xs' },
  lg: { img: 'h-14 w-14', title: 'text-xl', tagline: 'text-sm' },
};

export default function Logo({
  size = 'md',
  showTagline = true,
  taglineDesktopOnly = false,
  variant = 'default',
  className,
  imgClassName,
}) {
  const s = sizes[size];
  const isLight = variant === 'light';

  return (
    <div className={cn('flex min-w-0 items-center gap-2.5 sm:gap-3', className)}>
      <div
        className={cn(
          'relative shrink-0 overflow-hidden rounded-xl bg-[#0a0a0a] shadow-sm ring-1 ring-border/60',
          s.img,
        )}
      >
        <img
          src="/images/logo.png"
          alt=""
          className={cn('h-full w-full object-contain p-0.5', imgClassName)}
          width={48}
          height={48}
        />
      </div>
      {showTagline && (
        <div className="min-w-0">
          <span
            className={cn(
              'block truncate font-bold leading-tight',
              isLight ? 'text-white' : 'text-foreground',
              s.title,
            )}
          >
            ОртоДэй
          </span>
          <span
            className={cn(
              'block truncate leading-snug',
              isLight ? 'text-white/70' : 'text-muted',
              taglineDesktopOnly ? 'hidden 2xl:block' : 'text-[11px] sm:text-xs',
              s.tagline,
            )}
          >
            Мобильное протезирование на дому
          </span>
        </div>
      )}
    </div>
  );
}
