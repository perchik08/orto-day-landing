import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import Card from '../ui/Card';
import ImageReveal from '../ui/ImageReveal';
import { AnimateIn } from '../ui/AnimateIn';
import { scrollToSection } from '../../utils/scrollTo';
import { getIconTint } from '../../utils/visualTokens';

const benefits = [
  'Удобно для пациента и семьи',
  'Меньше стресса и поездок',
  'Возможность работы в привычной домашней среде',
  'Подходит для первичной диагностики, настройки и обслуживания',
  'Помощь по Краснодару и Краснодарскому краю',
];

export default function MobileService() {
  return (
    <section id="mobile-service" className="bg-sky-soft/60 py-16 md:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionTitle
              className="mb-6"
              title="Вам не нужно ехать в клинику — специалист может приехать к вам"
              description="Мобильная служба ОртоДэй помогает пройти консультацию, диагностику, замеры, настройку или ремонт протеза дома."
            />
            <p className="mb-8 leading-relaxed text-muted">
              Передвижная служба протезирования оснащена необходимым оборудованием для работы
              с пациентами с разными видами ампутаций и врожденного отсутствия конечностей.
              Мобильное протезирование на дому особенно важно, когда человеку сложно
              передвигаться или проходить первые этапы восстановления самостоятельно.
            </p>
            <ul className="mb-8 grid gap-3 sm:grid-cols-2">
              {benefits.map((item, i) => (
                <li key={item}>
                  <Card className="flex h-full items-start gap-3 !p-4 shadow-sm">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${getIconTint(i)}`}
                    >
                      ✓
                    </span>
                    <span className="text-sm font-medium text-foreground">{item}</span>
                  </Card>
                </li>
              ))}
            </ul>
            <Button onClick={() => scrollToSection('#consultation')}>
              Заказать выезд специалиста
            </Button>
          </div>

          <AnimateIn>
            <ImageReveal
              src="/images/hero/mobile-prosthetics.jpg"
              alt="Мобильное протезирование на дому"
              className="aspect-[4/3] overflow-hidden rounded-card shadow-card lg:aspect-[5/4]"
            />
          </AnimateIn>
        </div>
      </Container>
    </section>
  );
}
