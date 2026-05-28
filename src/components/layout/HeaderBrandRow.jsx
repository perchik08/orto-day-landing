import Logo from '../ui/Logo';
import CitySelector from '../ui/CitySelector';
import { cn } from '../../utils/cn';

export default function HeaderBrandRow({
  onLogoClick,
  showCity = true,
  logoSize = 'md',
  trailing,
  className,
}) {
  return (
    <div
      className={cn(
        'flex items-start justify-between gap-3 sm:gap-4',
        className,
      )}
    >
      {onLogoClick ? (
        <a
          href="#about"
          onClick={onLogoClick}
          className="min-w-0 max-w-[58%] shrink transition-opacity hover:opacity-90 sm:max-w-[65%]"
        >
          <Logo size={logoSize} showTagline />
        </a>
      ) : (
        <div className="min-w-0 max-w-[58%] shrink sm:max-w-[65%]">
          <Logo size={logoSize} showTagline />
        </div>
      )}

      <div className="flex shrink-0 items-start gap-2 sm:gap-3">
        {showCity && (
          <div className="relative z-50 flex w-[9.5rem] flex-col items-center sm:w-44">
            <span className="mb-1 w-full text-center text-xs text-muted">
              Ваш город
            </span>
            <CitySelector variant="compact" className="w-full" />
          </div>
        )}
        {trailing}
      </div>
    </div>
  );
}
