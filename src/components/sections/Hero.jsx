import { motion, useReducedMotion } from 'framer-motion';
import Container from '../ui/Container';
import Button from '../ui/Button';
import SafeImage from '../ui/SafeImage';
import ImageReveal from '../ui/ImageReveal';
import { scrollToSection } from '../../utils/scrollTo';
import { cn } from '../../utils/cn';

const bullets = [
  'Выезд специалиста на дом по Краснодару и Краснодарскому краю',
  'Помощь в получении протеза бесплатно',
  'Индивидуальный подбор под образ жизни и уровень активности',
  'Обучение ходьбе и сопровождение после установки',
];

const floatingCards = [
  { label: 'Выезд на дом', icon: '🏠' },
  { label: 'Помощь с документами', icon: '📋' },
  { label: 'Бесплатно по сертификату', icon: '✓' },
  { label: 'Школа ходьбы', icon: '🚶' },
];

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="about"
      className="section-anchor relative overflow-hidden bg-hero-mesh pb-16 pt-[10.25rem] sm:pt-[11rem] md:pb-24 lg:pt-[12rem] lg:pb-32 2xl:pt-[13.5rem]"
    >
      <div
        className="pointer-events-none absolute -right-24 top-8 h-[22rem] w-[22rem] rounded-full bg-secondary/30 opacity-35 blur-[90px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-16 bottom-4 h-80 w-80 rounded-full bg-warm/35 opacity-30 blur-[100px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-1/3 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-primary/25 opacity-30 blur-[80px]"
        aria-hidden
      />

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border/80 bg-surface/90 px-4 py-1.5 text-sm font-medium text-foreground shadow-sm backdrop-blur-sm">
              <span
                className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-primary to-secondary"
                aria-hidden
              />
              Протезирование ног · Краснодар и край
            </p>
            <h1 className="text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              Современный протез ноги — с оформлением документов, выездом на дом и
              обучением ходьбе
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
              ОртоДэй помогает получить индивидуальный протез по господдержке или
              электронному сертификату. Сопровождаем весь путь: от консультации и МТК до
              установки, настройки и реабилитации.
            </p>

            <ul className="mt-8 space-y-3">
              {bullets.map((item, i) => (
                <li key={item} className="flex gap-3 text-sm text-foreground sm:text-base">
                  <span
                    className={cn(
                      'mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full',
                      i % 3 === 0
                        ? 'bg-teal-soft text-primary'
                        : i % 3 === 1
                          ? 'bg-blue-soft text-secondary'
                          : 'bg-amber-soft text-warm',
                    )}
                  >
                    <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                href="#consultation"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#consultation');
                }}
                size="lg"
              >
                Получить консультацию
              </Button>
              <Button
                href="#process"
                variant="secondary"
                size="lg"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#process');
                }}
              >
                Посмотреть этапы протезирования
              </Button>
            </div>
          </motion.div>

          <div className="relative overflow-hidden lg:overflow-visible">
            <ImageReveal
              src="/images/hero/hero-main.jpg"
              alt="Современное протезирование ног в ОртоДэй"
              className="relative aspect-[4/5] rounded-card shadow-card sm:aspect-[5/6] lg:aspect-auto lg:h-[520px]"
            />

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -bottom-4 -left-2 w-36 overflow-hidden rounded-2xl border-4 border-background shadow-card sm:-left-6 sm:w-44"
            >
              <SafeImage
                src="/images/hero/hero-specialist.jpg"
                alt="Специалист ОртоДэй"
                className="aspect-[4/5]"
              />
            </motion.div>

            {floatingCards.map((card, i) => (
              <motion.div
                key={card.label}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="absolute hidden rounded-2xl border border-border bg-card/95 px-3 py-2 shadow-card backdrop-blur-sm xl:block"
                style={{
                  top: `${10 + i * 16}%`,
                  left: i % 2 === 0 ? '4%' : '8%',
                }}
              >
                <p className="text-xs font-semibold text-foreground">
                  <span className="mr-1">{card.icon}</span>
                  {card.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-2 sm:hidden">
          {floatingCards.map((card) => (
            <div
              key={card.label}
              className="rounded-2xl border border-border bg-card px-3 py-2.5 text-center text-xs font-semibold"
            >
              {card.label}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
