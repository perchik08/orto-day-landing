import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { StaggerGrid, StaggerItem } from '../ui/AnimateIn';
import { scrollToSection } from '../../utils/scrollTo';
import { getIconTint } from '../../utils/visualTokens';

const features = [
  'первичная адаптация к протезу',
  'обучение правильной постановке шага',
  'работа с балансом и устойчивостью',
  'рекомендации по безопасной нагрузке',
  'поддержка пациента и семьи',
  'сопровождение после первых занятий',
];

export default function WalkingSchool() {
  return (
    <section
      id="walking-school"
      className="bg-gradient-to-b from-amber-soft/80 to-peach-soft/40 py-16 md:py-24"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionTitle
              className="mb-6"
              title="Помогаем не просто получить протез, а снова уверенно ходить"
              description="После установки протеза реабилитолог помогает адаптироваться, освоить правильную походку и вернуть уверенность в движении."
            />
            <p className="mb-8 leading-relaxed text-muted">
              Получить протез — это только первый шаг. Школа ходьбы после ампутации в
              ОртоДэй помогает научиться пользоваться им в реальной жизни: вставать, ходить,
              сохранять равновесие и постепенно возвращаться к самостоятельности.
            </p>
            <Button variant="warm" onClick={() => scrollToSection('#consultation')}>
              Записаться на консультацию по реабилитации
            </Button>
          </div>

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-warm">
              Что входит
            </p>
            <StaggerGrid className="grid gap-3 sm:grid-cols-2">
              {features.map((item, i) => (
                <StaggerItem key={item}>
                  <Card className="!p-4">
                    <p className="flex items-start gap-2 text-sm font-medium text-foreground">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs ${getIconTint(i + 1)}`}
                      >
                        ✓
                      </span>
                      <span className="capitalize">{item}</span>
                    </p>
                  </Card>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </Container>
    </section>
  );
}
