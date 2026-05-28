import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { cities } from '../../data/cities';
import { useCity } from '../../context/CityContext';
import SectionDecor from '../ui/SectionDecor';
import { cn } from '../../utils/cn';
import { getTrustPill } from '../../utils/visualTokens';

const schema = z.object({
  name: z.string().min(2, 'Укажите имя'),
  phone: z.string().refine((val) => val.replace(/\D/g, '').length >= 10, {
    message: 'Укажите корректный телефон',
  }),
  city: z.string().min(1, 'Выберите город'),
});

const TRUST_POINTS = [
  'Ответим в рабочее время',
  'Консультация бесплатна',
  'Поможем с документами',
  'Выезд по Краснодару и краю',
];

export default function LeadForm() {
  const navigate = useNavigate();
  const { city: defaultCity } = useCity();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { city: defaultCity },
  });

  const onSubmit = (data) => {
    console.log('Lead form submission:', data);
    navigate('/thank-you');
  };

  const inputClass = cn(
    'w-full rounded-2xl border border-border bg-background px-4 py-3.5 text-foreground',
    'placeholder:text-muted/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20',
  );

  return (
    <section
      id="consultation"
      className="relative overflow-hidden bg-section-form py-16 md:py-24"
    >
      <SectionDecor warm />
      <Container className="relative">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-12">
          <div className="lg:pt-4">
            <SectionTitle
              title="Оставьте заявку — подскажем, с чего начать"
              description="Менеджер свяжется с вами, уточнит ситуацию и поможет выбрать следующий шаг: консультация, документы, подбор протеза, выезд специалиста или ремонт."
            />
            <ul className="mt-8 flex flex-col gap-2">
              {TRUST_POINTS.map((point, i) => (
                <li key={point} className={cn('pill-badge w-fit', getTrustPill(i))}>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <Card className="!p-6 md:!p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
                  Имя *
                </label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  className={inputClass}
                  placeholder="Как к вам обращаться"
                  {...register('name')}
                />
                {errors.name && (
                  <p className="mt-1.5 text-sm text-red-600">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-medium text-foreground">
                  Телефон *
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  className={inputClass}
                  placeholder="+7 (___) ___-__-__"
                  {...register('phone')}
                />
                {errors.phone && (
                  <p className="mt-1.5 text-sm text-red-600">{errors.phone.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="city" className="mb-2 block text-sm font-medium text-foreground">
                  Город *
                </label>
                <select id="city" className={inputClass} {...register('city')}>
                  {cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                {errors.city && (
                  <p className="mt-1.5 text-sm text-red-600">{errors.city.message}</p>
                )}
              </div>

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                Оставить заявку
              </Button>

              <p className="text-center text-xs text-muted">
                Нажимая на кнопку, вы соглашаетесь с политикой конфиденциальности.
              </p>
            </form>
          </Card>
        </div>
      </Container>
    </section>
  );
}
