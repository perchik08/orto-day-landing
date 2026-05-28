import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cities } from '../../data/cities';
import { useCity } from '../../context/CityContext';
import { cn } from '../../utils/cn';

function normalizeSearch(value) {
  return value.trim().toLowerCase().replace(/ё/g, 'е');
}

export default function CitySelector({ variant = 'compact', className }) {
  const { city, setCity } = useCity();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const searchRef = useRef(null);

  const filteredCities = useMemo(() => {
    const query = normalizeSearch(search);
    if (!query) return cities;
    return cities.filter((c) => normalizeSearch(c).includes(query));
  }, [search]);

  useEffect(() => {
    if (open) {
      setSearch('');
      const timer = window.setTimeout(() => searchRef.current?.focus(), 80);
      return () => window.clearTimeout(timer);
    }
    setSearch('');
    return undefined;
  }, [open]);

  const close = () => setOpen(false);

  const selectCity = (name) => {
    setCity(name);
    close();
  };

  const inputClass =
    'w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20';

  return (
    <div className={cn('relative', className)}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          'flex w-full items-center gap-2 text-left transition-colors hover:text-primary',
          variant === 'compact' && 'text-sm text-muted',
          variant === 'menu' &&
            'rounded-xl border border-border/80 bg-background px-3 py-3 text-foreground',
        )}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-soft text-primary">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        </span>
        <span className="min-w-0 flex-1">
          <span
            className={cn(
              'block truncate font-semibold',
              variant === 'compact' && 'text-foreground',
            )}
          >
            {city}
          </span>
        </span>
        <svg
          className={cn('h-4 w-4 shrink-0 transition-transform', open && 'rotate-180')}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.2 }}
            role="listbox"
            aria-label="Выбор города"
            className={cn(
              'mt-2 flex max-h-72 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-float',
              variant === 'compact'
                ? 'absolute left-0 right-0 top-full z-[60] w-full min-w-[9.5rem]'
                : 'relative z-50 w-full',
            )}
          >
            <div className="shrink-0 border-b border-border bg-card p-2">
              <label className="sr-only" htmlFor="city-search">
                Поиск города
              </label>
              <div className="relative">
                <svg
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  id="city-search"
                  ref={searchRef}
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') close();
                    if (e.key === 'Enter' && filteredCities.length === 1) {
                      selectCity(filteredCities[0]);
                    }
                  }}
                  placeholder="Поиск города..."
                  className={cn(inputClass, 'pl-9')}
                  autoComplete="off"
                />
              </div>
            </div>

            <ul className="min-h-0 flex-1 overflow-y-auto p-2">
              {filteredCities.length === 0 ? (
                <li className="px-3 py-6 text-center text-sm text-muted">
                  Город не найден
                </li>
              ) : (
                filteredCities.map((c) => (
                  <li key={c}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={c === city}
                      onClick={() => selectCity(c)}
                      className={cn(
                        'w-full rounded-xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-blue-soft/80',
                        c === city && 'bg-primary/10 font-semibold text-primary',
                      )}
                    >
                      {c}
                    </button>
                  </li>
                ))
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
