import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import Container from '../components/ui/Container';
import Logo from '../components/ui/Logo';
import Button from '../components/ui/Button';
import { TELEGRAM_URL, MAX_URL } from '../data/navigation';

export default function ThankYou() {
  const reduce = useReducedMotion();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-hero-mesh px-4 py-16">
      <Container className="max-w-lg text-center">
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mx-auto mb-8 flex justify-center">
            <Logo size="lg" showTagline={false} />
          </div>
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-teal-soft ring-2 ring-secondary/20">
            <svg className="h-7 w-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
            Спасибо, заявка отправлена
          </h1>
          <p className="mt-4 text-lg text-muted">
            Наш менеджер свяжется с вами в течение часа в рабочее время.
          </p>
          <p className="mt-3 text-sm text-muted">
            Если вопрос срочный, вы можете написать нам напрямую в Telegram или MAX.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button href={TELEGRAM_URL}>Написать в Telegram</Button>
            <Button href={MAX_URL} variant="secondary">
              Написать в MAX
            </Button>
          </div>

          <Link
            to="/"
            className="mt-8 inline-block text-sm font-semibold text-primary hover:underline"
          >
            ← Вернуться на сайт
          </Link>
        </motion.div>
      </Container>
    </div>
  );
}
