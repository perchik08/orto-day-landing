import { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Container from '../ui/Container';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { cities, DEFAULT_CITY } from '../../data/cities';
import {
  DOCUMENT_OPTIONS,
  HELP_FORMAT_OPTIONS,
  NEED_OPTIONS,
  QUIZ_TOTAL_STEPS,
  QUIZ_TRUST_POINTS,
  getQuizResult,
  validateQuizContact,
} from '../../data/quiz';
import { TELEGRAM_URL, MAX_URL } from '../../data/navigation';
import { scrollToSection } from '../../utils/scrollTo';
import SectionDecor from '../ui/SectionDecor';
import { cn } from '../../utils/cn';
import { getTrustPill } from '../../utils/visualTokens';

const INITIAL_ANSWERS = {
  need: '',
  city: DEFAULT_CITY,
  documents: '',
  helpFormat: '',
  name: '',
  phone: '',
};

const stepMotion = {
  initial: { opacity: 0, x: 16 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -16 },
};

function OptionButton({ selected, onClick, children, accent = 'teal' }) {
  const selectedStyles =
    accent === 'blue'
      ? 'border-secondary bg-blue-soft text-foreground shadow-sm ring-2 ring-secondary/20'
      : accent === 'warm'
        ? 'border-warm/60 bg-amber-soft text-foreground shadow-sm ring-2 ring-warm/25'
        : 'border-primary bg-teal-soft text-foreground shadow-sm ring-2 ring-primary/20';

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'w-full rounded-2xl border px-4 py-4 text-left text-sm font-medium leading-snug transition-all sm:text-base',
        selected
          ? selectedStyles
          : 'border-border bg-surface text-foreground hover:border-secondary/25 hover:bg-blue-soft/40',
      )}
    >
      {children}
    </button>
  );
}

function QuizProgress({ step, reduce }) {
  const percent = (step / QUIZ_TOTAL_STEPS) * 100;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-foreground">
          Шаг {step} из {QUIZ_TOTAL_STEPS}
        </span>
        <span className="text-muted">{Math.round(percent)}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-border/80">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
          initial={reduce ? false : { width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

function QuizResultView({ result, onRestart }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <Card className="!p-6 sm:!p-8">
        <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          Персональный план
        </div>
        <h3 className="text-xl font-bold leading-tight text-foreground sm:text-2xl">
          {result.title}
        </h3>
        <p className="mt-4 leading-relaxed text-muted">{result.text}</p>

        <p className="mt-6 text-sm font-semibold text-foreground">Следующие шаги:</p>
        <ol className="mt-3 space-y-2">
          {result.steps.map((item, i) => (
            <li key={item} className="flex gap-3 text-sm text-foreground">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-primary text-xs font-bold text-white">
                {i + 1}
              </span>
              <span className="pt-0.5">{item}</span>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button className="w-full sm:w-auto" onClick={() => scrollToSection('#consultation')}>
            Оставить заявку
          </Button>
          <Button href={TELEGRAM_URL} variant="secondary" className="w-full sm:w-auto">
            Написать в Telegram
          </Button>
          <Button href={MAX_URL} variant="secondary" className="w-full sm:w-auto">
            Написать в MAX
          </Button>
        </div>

        <button
          type="button"
          onClick={onRestart}
          className="mt-6 text-sm font-medium text-primary hover:underline"
        >
          Пройти заново
        </button>
      </Card>
    </motion.div>
  );
}

export default function QuizSection() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(1);
  const [completed, setCompleted] = useState(false);
  const [answers, setAnswers] = useState(INITIAL_ANSWERS);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  const motionProps = reduce
    ? {}
    : {
        initial: stepMotion.initial,
        animate: stepMotion.animate,
        exit: stepMotion.exit,
        transition: { duration: 0.3 },
      };

  const update = (key, value) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validateCurrentStep = () => {
    const nextErrors = {};

    if (step === 1 && !answers.need) {
      nextErrors.need = 'Выберите вариант';
    }
    if (step === 2 && !answers.city) {
      nextErrors.city = 'Выберите город';
    }
    if (step === 3 && !answers.documents) {
      nextErrors.documents = 'Выберите вариант';
    }
    if (step === 4 && !answers.helpFormat) {
      nextErrors.helpFormat = 'Выберите вариант';
    }
    if (step === 5) {
      Object.assign(nextErrors, validateQuizContact(answers));
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const goNext = () => {
    if (!validateCurrentStep()) return;

    if (step < QUIZ_TOTAL_STEPS) {
      setStep((s) => s + 1);
      return;
    }

    const payload = {
      need: answers.need,
      city: answers.city,
      documents: answers.documents,
      helpFormat: answers.helpFormat,
      name: answers.name.trim(),
      phone: answers.phone,
    };

    console.log('Quiz submission:', payload);

    setResult(getQuizResult(answers));
    setCompleted(true);
  };

  const goBack = () => {
    if (step > 1) setStep((s) => s - 1);
  };

  const restart = () => {
    setAnswers(INITIAL_ANSWERS);
    setErrors({});
    setResult(null);
    setCompleted(false);
    setStep(1);
  };

  const stepTitle = useMemo(() => {
    const titles = {
      1: 'Что вам сейчас нужно?',
      2: 'В каком вы городе?',
      3: 'Есть ли у вас документы?',
      4: 'Как удобнее получить помощь?',
      5: 'Куда отправить план действий?',
    };
    return titles[step];
  }, [step]);

  const inputClass = cn(
    'w-full rounded-2xl border border-border bg-background px-4 py-3.5 text-foreground',
    'placeholder:text-muted/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20',
  );

  return (
    <section id="quiz" className="relative overflow-hidden bg-section-quiz py-16 md:py-24">
      <SectionDecor warm />
      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12 xl:gap-16">
          {/* Левая колонка: описание */}
          <div className="lg:sticky lg:top-36 lg:self-start">
            <p className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-secondary">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-primary to-secondary" />
              Быстрый маршрут
            </p>
            <h2 className="text-2xl font-bold leading-tight text-foreground sm:text-3xl lg:text-4xl">
              Подскажем, с чего начать именно в вашей ситуации
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Ответьте на несколько вопросов — покажем ближайший шаг: консультация,
              документы, подбор протеза, выезд специалиста, ремонт или школа ходьбы.
            </p>

            <ul className="mt-8 flex flex-wrap gap-2">
              {QUIZ_TRUST_POINTS.map((point, i) => (
                <li
                  key={point}
                  className={cn(
                    'pill-badge shadow-sm',
                    getTrustPill(i),
                  )}
                >
                  {point}
                </li>
              ))}
            </ul>

            {!completed && (
              <div className="mt-8 hidden lg:block">
                <QuizProgress step={step} reduce={reduce} />
              </div>
            )}
          </div>

          {/* Правая колонка: квиз */}
          <div>
            {completed && result ? (
              <QuizResultView result={result} onRestart={restart} />
            ) : (
              <Card className="border-white/80 bg-surface/95 !p-5 shadow-card backdrop-blur-sm sm:!p-8">
                <div className="mb-6 lg:hidden">
                  <QuizProgress step={step} reduce={reduce} />
                </div>

                <AnimatePresence mode="wait">
                  <motion.div key={step} {...motionProps}>
                    <h3 className="text-lg font-bold text-foreground sm:text-xl">
                      {stepTitle}
                    </h3>

                    <div className="mt-5">
                      {step === 1 && (
                        <div className="grid gap-2 sm:grid-cols-2">
                          {NEED_OPTIONS.map((option, i) => (
                            <motion.div
                              key={option}
                              initial={reduce ? false : { opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: reduce ? 0 : i * 0.04 }}
                            >
                              <OptionButton
                                selected={answers.need === option}
                                accent={i % 3 === 1 ? 'blue' : i % 3 === 2 ? 'warm' : 'teal'}
                                onClick={() => update('need', option)}
                              >
                                {option}
                              </OptionButton>
                            </motion.div>
                          ))}
                          {errors.need && (
                            <p className="col-span-full text-sm text-red-600">{errors.need}</p>
                          )}
                        </div>
                      )}

                      {step === 2 && (
                        <div>
                          <label htmlFor="quiz-city" className="sr-only">
                            Город
                          </label>
                          <select
                            id="quiz-city"
                            value={answers.city}
                            onChange={(e) => update('city', e.target.value)}
                            className={cn(inputClass, 'appearance-none')}
                          >
                            {cities.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                          {errors.city && (
                            <p className="mt-2 text-sm text-red-600">{errors.city}</p>
                          )}
                        </div>
                      )}

                      {step === 3 && (
                        <div className="grid gap-2">
                          {DOCUMENT_OPTIONS.map((option, i) => (
                            <motion.div
                              key={option}
                              initial={reduce ? false : { opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: reduce ? 0 : i * 0.05 }}
                            >
                              <OptionButton
                                selected={answers.documents === option}
                                onClick={() => update('documents', option)}
                              >
                                {option}
                              </OptionButton>
                            </motion.div>
                          ))}
                          {errors.documents && (
                            <p className="text-sm text-red-600">{errors.documents}</p>
                          )}
                        </div>
                      )}

                      {step === 4 && (
                        <div className="grid gap-2">
                          {HELP_FORMAT_OPTIONS.map((option, i) => (
                            <motion.div
                              key={option}
                              initial={reduce ? false : { opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: reduce ? 0 : i * 0.05 }}
                            >
                              <OptionButton
                                selected={answers.helpFormat === option}
                                onClick={() => update('helpFormat', option)}
                              >
                                {option}
                              </OptionButton>
                            </motion.div>
                          ))}
                          {errors.helpFormat && (
                            <p className="text-sm text-red-600">{errors.helpFormat}</p>
                          )}
                        </div>
                      )}

                      {step === 5 && (
                        <div className="space-y-4">
                          <p className="text-sm text-muted">
                            Город:{' '}
                            <span className="font-semibold text-foreground">{answers.city}</span>
                          </p>
                          <div>
                            <label htmlFor="quiz-name" className="mb-2 block text-sm font-medium">
                              Имя *
                            </label>
                            <input
                              id="quiz-name"
                              type="text"
                              value={answers.name}
                              onChange={(e) => update('name', e.target.value)}
                              placeholder="Как к вам обращаться"
                              className={inputClass}
                              autoComplete="name"
                            />
                            {errors.name && (
                              <p className="mt-1.5 text-sm text-red-600">{errors.name}</p>
                            )}
                          </div>
                          <div>
                            <label htmlFor="quiz-phone" className="mb-2 block text-sm font-medium">
                              Телефон *
                            </label>
                            <input
                              id="quiz-phone"
                              type="tel"
                              value={answers.phone}
                              onChange={(e) => update('phone', e.target.value)}
                              placeholder="+7 (___) ___-__-__"
                              className={inputClass}
                              autoComplete="tel"
                            />
                            {errors.phone && (
                              <p className="mt-1.5 text-sm text-red-600">{errors.phone}</p>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={goBack}
                    disabled={step === 1}
                    className="w-full sm:w-auto"
                  >
                    Назад
                  </Button>
                  <Button type="button" onClick={goNext} className="w-full sm:ml-auto sm:w-auto">
                    {step === QUIZ_TOTAL_STEPS ? 'Получить план действий' : 'Далее'}
                  </Button>
                </div>
              </Card>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
