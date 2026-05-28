import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import { StaggerGrid, StaggerItem } from '../ui/AnimateIn';
import { getIconTint } from '../../utils/visualTokens';

const cases = [
  {
    title: 'Нужен первый протез',
    text: 'Подберем решение, объясним варианты, поможем пройти оформление и подготовиться к установке.',
    icon: '1',
  },
  {
    title: 'Нужно получить протез бесплатно',
    text: 'Поможем с документами, МТК, ИПРА, электронным сертификатом и взаимодействием с госорганами.',
    icon: '2',
  },
  {
    title: 'Нужна настройка или ремонт',
    text: 'Проверим состояние протеза, выполним обслуживание, ремонт и подгонку.',
    icon: '3',
  },
  {
    title: 'Нужно научиться ходить',
    text: 'Реабилитолог поможет освоить протез, вернуть уверенность в движении и снизить страх первых шагов.',
    icon: '4',
  },
];

export default function HelpCases() {
  return (
    <section
      id="help"
      className="section-anchor bg-[linear-gradient(rgba(30,58,95,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(30,58,95,0.025)_1px,transparent_1px)] bg-[length:48px_48px] py-16 md:py-24"
    >
      <Container>
        <SectionTitle
          title="Помогаем на всех этапах после ампутации или при необходимости замены протеза"
        />
        <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cases.map((item, i) => (
            <StaggerItem key={item.title}>
              <Card hover className="h-full">
                <div
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl text-lg font-bold ${getIconTint(i)}`}
                >
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Container>
    </section>
  );
}
