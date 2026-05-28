import { motion, useReducedMotion } from 'framer-motion';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import { StaggerGrid, StaggerItem } from '../ui/AnimateIn';
const steps = [
  {
    title: 'Получаем ваш запрос',
    text: 'Вы оставляете заявку, описываете ситуацию, город и удобный формат связи.',
  },
  {
    title: 'Проводим первичную диагностику',
    text: 'Обсуждаем медицинскую ситуацию, документы, уровень ампутации, образ жизни и цели.',
  },
  {
    title: 'Снимаем замеры',
    text: 'Специалист проводит необходимые измерения и подготавливает данные для изготовления гильзы.',
  },
  {
    title: 'Изготавливаем и подгоняем протез',
    text: 'Создаем индивидуальное изделие, регулируем посадку, комфорт и функциональность.',
  },
  {
    title: 'Устанавливаем и настраиваем',
    text: 'Проводим диагностическую и окончательную подгонку, проверяем удобство и безопасность.',
  },
  {
    title: 'Обучаем и сопровождаем',
    text: 'Реабилитолог помогает адаптироваться, освоить ходьбу и вернуться к повседневной активности.',
  },
];

function ProcessStep({ step, index }) {
  const reduce = useReducedMotion();

  return (
    <StaggerItem className="relative flex gap-6 md:gap-0 md:even:flex-row-reverse">
      <div className="hidden flex-1 md:block" />
      <motion.div
        className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-sm font-bold text-white shadow-sm md:absolute md:left-1/2 md:-translate-x-1/2"
        initial={reduce ? false : { scale: 0.85, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.4, delay: index * 0.06 }}
      >
        {index + 1}
      </motion.div>
      <motion.div
        className="flex-1 rounded-card-sm border border-border bg-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-warm/40 hover:shadow-card-hover md:max-w-[calc(50%-2.5rem)]"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.45, delay: index * 0.06 }}
      >
        <h3 className="text-lg font-bold text-foreground">{step.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
      </motion.div>
    </StaggerItem>
  );
}

export default function Process() {
  const reduce = useReducedMotion();

  return (
    <section id="process" className="bg-blue-soft/50 py-16 md:py-24">
      <Container>
        <SectionTitle
          title="От первой консультации до уверенной ходьбы — понятный процесс в 6 этапов"
        />

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-5 top-0 hidden h-full w-0.5 overflow-hidden rounded-full bg-border/60 md:left-1/2 md:block md:-translate-x-px">
            <motion.div
              className="h-full w-full origin-top bg-timeline"
              initial={reduce ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <StaggerGrid className="space-y-6 md:space-y-8">
            {steps.map((step, i) => (
              <ProcessStep key={step.title} step={step} index={i} />
            ))}
          </StaggerGrid>
        </div>
      </Container>
    </section>
  );
}
