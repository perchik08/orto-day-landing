import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { StaggerGrid, StaggerItem } from '../ui/AnimateIn';
import { scrollToSection } from '../../utils/scrollTo';

const situations = [
  'протез натирает или стал неудобным',
  'изменилась посадка гильзы',
  'нужна регулировка',
  'появились посторонние звуки',
  'требуется замена элементов',
  'нужен выезд специалиста',
  'нужна консультация после установки',
];

export default function Repair() {
  return (
    <section id="repair" className="py-16 md:py-24">
      <Container>
        <SectionTitle
          title="Ремонтируем, настраиваем и обслуживаем протезы"
          description="Если протез стал неудобным, требует подгонки, ремонта или замены элементов — оставьте заявку, специалист подскажет решение. Ремонт протезов в Краснодаре — с выездом на дом."
        />

        <StaggerGrid className="mb-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {situations.map((item) => (
            <StaggerItem key={item}>
              <Card className="flex items-center gap-3 !p-4 hover:border-secondary/25">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-soft text-secondary">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
                <p className="text-sm font-medium capitalize text-foreground">{item}</p>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <div
          className="overflow-hidden rounded-card border border-[#1a3045] p-8 shadow-card md:flex md:items-center md:justify-between md:gap-8 md:p-10"
          style={{ backgroundColor: '#243B53' }}
        >
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-[#D8F0FF]">
              Сервис и выезд
            </p>
            <h3 className="mt-2 text-xl font-bold text-white md:text-2xl">
              Оставьте заявку — подберём решение и формат помощи
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              Ремонт, настройка и консультация — в офисе или с выездом специалиста на дом.
            </p>
          </div>
          <Button variant="warm" className="mt-6 shrink-0 md:mt-0" onClick={() => scrollToSection('#consultation')}>
            Оставить заявку на ремонт
          </Button>
        </div>
      </Container>
    </section>
  );
}
