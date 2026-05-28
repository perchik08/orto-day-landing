import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import Card from '../ui/Card';
import {
  PHONE,
  PHONE_HREF,
  EMAIL,
  TELEGRAM_URL,
  MAX_URL,
} from '../../data/navigation';
import { cn } from '../../utils/cn';

const contactCards = [
  {
    label: 'Телефон',
    value: PHONE,
    href: PHONE_HREF,
    icon: '📞',
    tint: 'bg-teal-soft text-primary',
  },
  {
    label: 'Email',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: '✉️',
    tint: 'bg-blue-soft text-blue-dark',
  },
];

export default function Contacts() {
  return (
    <section id="contacts" className="py-16 md:py-24">
      <Container>
        <SectionTitle title="Свяжитесь с ОртоДэй удобным способом" align="center" />

        <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
          {contactCards.map((item) => (
            <Card key={item.label} hover className="text-center">
              <span
                className={cn(
                  'mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl text-xl',
                  item.tint,
                )}
              >
                {item.icon}
              </span>
              <p className="text-sm text-muted">{item.label}</p>
              <a
                href={item.href}
                className="mt-2 block text-lg font-semibold text-primary hover:underline"
              >
                {item.value}
              </a>
            </Card>
          ))}

          <Card className="flex flex-col items-center justify-center gap-3 sm:col-span-2 sm:flex-row">
            <Button
              href={TELEGRAM_URL}
              variant="secondary"
              className="border-secondary/20 hover:border-secondary hover:bg-blue-soft/50"
            >
              <span className="mr-1 text-secondary">●</span> Telegram
            </Button>
            <Button
              href={MAX_URL}
              variant="secondary"
              className="border-primary/20 hover:border-primary hover:bg-teal-soft/50"
            >
              <span className="mr-1 text-primary">●</span> MAX
            </Button>
          </Card>

          <Card className="sm:col-span-2">
            <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-soft text-warm text-xl">
              📍
            </span>
            <p className="text-sm font-semibold text-primary">Адрес офиса</p>
            <p className="mt-2 text-foreground">г. Краснодар, ул. Северная 324К, 8 этаж</p>
            <p className="mt-4 text-sm font-semibold text-blue-dark">Юридический адрес</p>
            <p className="mt-2 text-sm text-muted">
              Республика Адыгея, р-н Тахтамукайский, аул Новая Адыгея, ул. Береговая, стр. 4/2
            </p>
          </Card>

          <Card className="border-graphite/10 bg-blue-soft/30 sm:col-span-2">
            <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-graphite/10 text-graphite text-xl">
              📄
            </span>
            <p className="text-sm font-semibold text-graphite">Реквизиты</p>
            <ul className="mt-3 space-y-1 text-sm text-muted">
              <li>ООО «ОртоДэй»</li>
              <li>ИНН 2308292060</li>
              <li>ОГРН 1232300032580</li>
              <li>Лицензия № Л041-01168-01/04465970</li>
            </ul>
          </Card>
        </div>
      </Container>
    </section>
  );
}
