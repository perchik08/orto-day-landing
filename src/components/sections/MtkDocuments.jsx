import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { StaggerGrid, StaggerItem } from '../ui/AnimateIn';
import { scrollToSection } from '../../utils/scrollTo';
import { getIconTint } from '../../utils/visualTokens';

const items = [
  { title: 'акт МТК', icon: '📄' },
  { title: 'документы для ИПРА', icon: '📋' },
  { title: 'консультацию по электронному сертификату', icon: '💳' },
  { title: 'документы для компенсации', icon: '✓' },
  { title: 'подбор протеза под медицинские рекомендации', icon: '🦿' },
  { title: 'консультацию по взаимодействию с госорганами', icon: '🏛' },
];

export default function MtkDocuments() {
  return (
    <section
      id="mtk"
      className="bg-gradient-to-br from-blue-soft/70 via-background to-blue-soft/40 py-16 md:py-24"
    >
      <Container>
        <SectionTitle
          title="Поможем оформить акт МТК и документы для получения протеза"
          description="Разберемся в вашей ситуации, объясним порядок действий и поможем подготовить документы для получения протеза по господдержке."
        />
        <p className="-mt-6 mb-10 max-w-3xl leading-relaxed text-muted">
          Акт медико-технической комиссии может потребоваться для оформления инвалидности,
          ИПРА, получения электронного сертификата или компенсации. Протезирование по
          электронному сертификату — один из путей, который мы разъясняем на консультации.
        </p>

        <StaggerGrid className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <StaggerItem key={item.title}>
              <Card
                hover
                className="flex h-full items-start gap-4 border-blue-soft !bg-surface !p-5 hover:border-secondary/30"
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-xl ${getIconTint(i)}`}
                >
                  {item.icon}
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase text-blue-dark">Поможем с</p>
                  <h3 className="mt-1 font-semibold capitalize text-foreground">{item.title}</h3>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <Button onClick={() => scrollToSection('#consultation')}>
          Получить помощь с документами
        </Button>
      </Container>
    </section>
  );
}
