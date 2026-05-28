import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Button from '../ui/Button';
import BurgerButton from '../ui/BurgerButton';
import HeaderBrandRow from './HeaderBrandRow';
import MobileMenu from './MobileMenu';
import { navigation, PHONE, PHONE_HREF } from '../../data/navigation';
import { useSmartHeader } from '../../hooks/useSmartHeader';
import { useActiveSection } from '../../hooks/useActiveSection';
import { scrollToSection } from '../../utils/scrollTo';
import { cn } from '../../utils/cn';

export default function Header() {
  const reduce = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection();

  const {
    isScrolled,
    isHidden,
    isVisible,
    isAtTop,
    onTopZoneEnter,
    onTopZoneLeave,
  } = useSmartHeader();

  const handleNav = (e, href) => {
    e.preventDefault();
    scrollToSection(href);
  };

  const showFloatingBurger = !isVisible && !menuOpen;

  const headerTransition = reduce
    ? { duration: 0 }
    : { duration: 0.35, ease: [0.22, 1, 0.36, 1] };

  return (
    <>
      {/* Зона наведения у верхнего края (десктоп) */}
      <div
        className={cn(
          'fixed inset-x-0 top-0 z-[48] hidden h-20 lg:block',
          isHidden && !isAtTop ? 'pointer-events-auto' : 'pointer-events-none',
        )}
        onMouseEnter={onTopZoneEnter}
        onMouseLeave={onTopZoneLeave}
        aria-hidden
      />

      <motion.header
        className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4 lg:px-6"
        initial={false}
        animate={{ y: isVisible ? 0 : '-100%' }}
        transition={headerTransition}
      >
        <div
          className={cn(
            'pointer-events-auto mx-auto w-full max-w-container overflow-visible rounded-[1.35rem] border backdrop-blur-xl transition-all duration-300 sm:rounded-[1.5rem]',
            'glass-island shadow-float',
            isAtTop
              ? 'border-white/70'
              : 'glass-island-scrolled border-secondary/15',
            isScrolled && 'backdrop-blur-2xl',
          )}
        >
          <div
            className={cn(
              'flex flex-col transition-all duration-300',
              isScrolled
                ? 'gap-2 px-4 py-2.5 sm:px-5 sm:py-3 lg:px-6'
                : 'gap-2.5 px-4 py-3 sm:px-5 sm:py-3.5 lg:gap-3 lg:px-6 lg:py-4',
            )}
          >
            <HeaderBrandRow
              onLogoClick={(e) => handleNav(e, '#about')}
              showCity
            />

            <div className="flex items-center justify-between gap-3 border-t border-border/50 pt-2.5">
              <nav
                className="hidden min-w-0 flex-1 2xl:block"
                aria-label="Основное меню"
              >
                <ul className="flex flex-wrap items-center justify-center gap-x-0.5 gap-y-1">
                  {navigation.map((item) => {
                    const sectionId = item.href.replace('#', '');
                    const isActive = activeSection === sectionId;

                    return (
                      <li key={item.href} className="shrink-0">
                        <a
                          href={item.href}
                          onClick={(e) => handleNav(e, item.href)}
                          className={cn(
                            'block whitespace-nowrap rounded-xl px-2.5 py-1.5 text-sm font-medium transition-colors duration-250',
                            isActive
                              ? 'bg-teal-soft text-primary'
                              : 'text-muted hover:bg-blue-soft/80 hover:text-foreground',
                          )}
                        >
                          {item.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="flex w-full items-center justify-end gap-2 sm:gap-3 2xl:ml-auto 2xl:w-auto">
                <a
                  href={PHONE_HREF}
                  className="hidden whitespace-nowrap text-sm font-semibold text-foreground hover:text-primary lg:block"
                >
                  {PHONE}
                </a>
                <Button
                  href="#consultation"
                  onClick={(e) => handleNav(e, '#consultation')}
                  size="sm"
                  className="hidden sm:inline-flex"
                >
                  <span className="hidden 2xl:inline">Получить консультацию</span>
                  <span className="2xl:hidden">Консультация</span>
                </Button>

                <div className={cn('2xl:hidden', !isVisible && 'opacity-0 pointer-events-none')}>
                  <BurgerButton
                    open={menuOpen}
                    onClick={() => setMenuOpen(true)}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Плавающий burger, когда шапка скрыта */}
      <AnimatePresence>
        {showFloatingBurger && (
          <motion.div
            className="pointer-events-auto fixed right-4 top-4 z-50 2xl:hidden"
            initial={reduce ? false : { opacity: 0, y: -12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: -8, scale: 0.92 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <BurgerButton onClick={() => setMenuOpen(true)} />
          </motion.div>
        )}
      </AnimatePresence>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
