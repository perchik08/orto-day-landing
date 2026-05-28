import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../ui/Button';
import HeaderBrandRow from './HeaderBrandRow';
import { navigation, PHONE, PHONE_HREF, TELEGRAM_URL, MAX_URL } from '../../data/navigation';
import { scrollToSection } from '../../utils/scrollTo';

const itemVariants = {
  hidden: { opacity: 0, x: 24 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.05 + i * 0.05, duration: 0.35 },
  }),
};

export default function MobileMenu({ open, onClose }) {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleNav = (href) => {
    scrollToSection(href, onClose);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[55] bg-foreground/25 backdrop-blur-md 2xl:hidden"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed inset-y-0 right-0 z-[56] flex w-full max-w-md flex-col border-l border-border/60 bg-card/95 shadow-2xl backdrop-blur-xl 2xl:hidden"
          >
            {/* Ярус 1: логотип + город + закрыть */}
            <div className="relative z-10 shrink-0 overflow-visible border-b border-border px-5 py-4">
              <HeaderBrandRow
                showCity
                logoSize="md"
                trailing={
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-border bg-card"
                    aria-label="Закрыть меню"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                }
              />
            </div>

            {/* Ярус 2: навигация и контакты */}
            <div className="flex min-h-0 flex-1 flex-col">
              <div className="flex-1 overflow-y-auto px-5 py-5">
                <nav aria-label="Мобильное меню">
                  <ul className="space-y-0.5">
                    {navigation.map((item, i) => (
                      <motion.li
                        key={item.href}
                        custom={i}
                        initial="hidden"
                        animate="visible"
                        variants={itemVariants}
                      >
                        <button
                          type="button"
                          onClick={() => handleNav(item.href)}
                          className="flex w-full items-center whitespace-nowrap rounded-2xl px-4 py-3.5 text-left text-base font-medium leading-tight text-foreground transition-colors hover:bg-teal-soft active:bg-blue-soft/80"
                        >
                          {item.label}
                        </button>
                      </motion.li>
                    ))}
                  </ul>
                </nav>
              </div>

              <div className="shrink-0 border-t border-border bg-background-alt px-5 py-6">
                <p className="mb-1 text-sm text-muted">Адрес</p>
                <p className="mb-4 text-sm font-medium text-foreground">
                  г. Краснодар, ул. Северная 324К, 8 этаж
                </p>
                <a
                  href={PHONE_HREF}
                  className="mb-4 block text-lg font-semibold text-primary"
                >
                  {PHONE}
                </a>
                <div className="mb-5 flex gap-3">
                  <Button href={TELEGRAM_URL} variant="secondary" size="sm" className="flex-1">
                    Telegram
                  </Button>
                  <Button href={MAX_URL} variant="secondary" size="sm" className="flex-1">
                    MAX
                  </Button>
                </div>
                <Button
                  className="w-full"
                  onClick={() => handleNav('#consultation')}
                >
                  Оставить заявку
                </Button>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
