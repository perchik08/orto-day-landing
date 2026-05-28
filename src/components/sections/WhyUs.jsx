import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import { StaggerGrid, StaggerItem } from '../ui/AnimateIn';
import { getIconTint } from '../../utils/visualTokens';

const reasons = [
  {
    title: 'Выезжаем на дом',
    text: 'Специалист может приехать к вам домой для консультации, диагностики, замеров, настройки или обслуживания протеза.',
    icon: '🏠',
  },
  {
    title: 'Помогаем получить протез бесплатно',
    text: 'Сопровождаем оформление по господдержке, компенсации или электронному сертификату.',
    icon: '📋',
  },
  {
    title: 'Подбираем индивидуальное решение',
    text: 'Учитываем уровень ампутации, состояние культи, возраст, вес, образ жизни и желаемый уровень активности.',
    icon: '🦿',
  },
  {
    title: 'Работаем с разными случаями',
    text: 'Изготавливаем протезы голени, бедра, купальные, лечебно-тренировочные, бионические и решения для сложных случаев.',
    icon: '⚙️',
  },
  {
    title: 'Обучаем пользоваться протезом',
    text: 'После установки реабилитолог помогает адаптироваться и вернуть уверенность в движении.',
    icon: '🚶',
  },
  {
    title: 'Сопровождаем после установки',
    text: 'Остаемся на связи после выдачи протеза: гарантия, ремонт, обслуживание и консультации.',
    icon: '🤝',
  },
  {
    title: 'Используем сертифицированные изделия',
    text: 'Продукция ОртоДэй сертифицирована и изготавливается с учетом медицинских требований и индивидуальных параметров пациента.',
    icon: '✓',
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-background-alt py-16 md:py-24">
      <Container>
        <SectionTitle
          title="Почему пациенты выбирают ОртоДэй"
          description="Мы совмещаем протезирование, оформление документов, мобильный выезд и реабилитацию в одном процессе."
        />
        <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item, i) => (
            <StaggerItem key={item.title}>
              <Card hover className="h-full">
                <div
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl text-xl ${getIconTint(i)}`}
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
