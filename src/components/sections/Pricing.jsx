import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { pricingRows } from '../../data/pricing';
import { scrollToSection } from '../../utils/scrollTo';

export default function Pricing() {
  return (
    <section id="pricing" className="bg-background-alt py-16 md:py-24">
      <Container>
        <SectionTitle
          title="Стоимость зависит от уровня активности, комплектации и способа оплаты"
          description="Многие пациенты могут получить протез бесплатно по господдержке, электронному сертификату или компенсации. На консультации мы подскажем возможный вариант именно для вашей ситуации."
        />

        <div className="hidden overflow-hidden rounded-card-sm border border-border bg-card shadow-card md:block">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-background-alt">
                <th className="px-6 py-4 font-semibold text-foreground">Уровень активности</th>
                <th className="px-6 py-4 font-semibold text-foreground">Наименование</th>
                <th className="px-6 py-4 font-semibold text-foreground">Стоимость</th>
              </tr>
            </thead>
            <tbody>
              {pricingRows.map((row, i) => (
                <tr
                  key={`${row.level}-${row.name}-${i}`}
                  className="border-b border-border last:border-0"
                >
                  <td className="px-6 py-4 text-muted">{row.level}</td>
                  <td className="px-6 py-4 text-foreground">{row.name}</td>
                  <td className="whitespace-nowrap px-6 py-4 font-semibold text-primary">
                    {row.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-4 md:hidden">
          {pricingRows.map((row, i) => (
            <Card key={`${row.level}-${i}`} className="!p-5">
              <p className="text-xs font-semibold uppercase text-muted">
                Уровень {row.level}
              </p>
              <p className="mt-2 font-medium text-foreground">{row.name}</p>
              <p className="mt-2 text-lg font-bold text-primary">{row.price}</p>
            </Card>
          ))}
        </div>

        <p className="mt-6 text-xs leading-relaxed text-muted">
          Цены носят информационный характер и не являются публичной офертой. Итоговая
          стоимость зависит от комплектации, медицинских показаний и индивидуальных
          параметров пациента.
        </p>

        <Button className="mt-8" onClick={() => scrollToSection('#consultation')}>
          Рассчитать вариант протезирования
        </Button>
      </Container>
    </section>
  );
}
