import { motion } from 'framer-motion';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import { AnimateIn, StaggerGrid, StaggerItem } from '../ui/AnimateIn';
import SectionDecor from '../ui/SectionDecor';
import { scrollToSection } from '../../utils/scrollTo';

const steps = [
  'Вы оставляете заявку',
  'Мы проводим консультацию',
  'Проверяем вашу ситуацию и документы',
  'Помогаем оформить необходимые заключения',
  'Подбираем протез',
  'Изготавливаем, устанавливаем и обучаем пользоваться',
];

export default function FreeProsthetics() {
  return (
    <section
      id="free-prosthetics"
      className="relative overflow-hidden bg-section-warm py-16 md:py-24"
    >
      <SectionDecor warm />
      <Container className="relative">
        <div className="overflow-hidden rounded-card border border-border/80 bg-surface shadow-card">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 md:p-12 lg:p-14">
              <span className="pill-badge mb-6 bg-amber-soft text-graphite border border-warm/30">
                Господдержка и электронный сертификат
              </span>
              <SectionTitle
                className="mb-8"
                title="Протез можно получить бесплатно — по господдержке или электронному сертификату"
                description="Граждане РФ, потерявшие конечность после ампутации или имеющие врожденное недоразвитие конечности, могут получить протезирование за счет государства. ОртоДэй помогает пройти этот путь без лишней бюрократии."
              />
              <p className="leading-relaxed text-muted">
                Мы объясним, какие документы нужны, поможем подготовить акт МТК, подскажем по
                ИПРА, электронному сертификату и возможным вариантам компенсации. Протез ноги
                бесплатно — реальная возможность при правильном сопровождении.
              </p>
              <Button
                className="mt-8"
                onClick={() => scrollToSection('#consultation')}
              >
                Узнать, могу ли я получить протез бесплатно
              </Button>
            </div>

            <AnimateIn className="border-t border-border bg-amber-soft/40 p-8 md:p-12 lg:border-l lg:border-t-0">
              <p className="mb-6 text-sm font-semibold uppercase tracking-wide text-primary">
                Как это работает
              </p>
              <StaggerGrid className="space-y-4">
                {steps.map((step, i) => (
                  <StaggerItem key={step} as={motion.li} className="flex list-none gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-sm font-bold text-white shadow-sm">
                      {i + 1}
                    </span>
                    <span className="pt-2 font-medium text-foreground">{step}</span>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </AnimateIn>
          </div>
        </div>
      </Container>
    </section>
  );
}
