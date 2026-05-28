import Container from '../ui/Container';
import { StaggerGrid, StaggerItem } from '../ui/AnimateIn';

const trustItems = [
  { label: 'Сертификат', value: '№ RU.32468.04ЛЕГО.О10.4977', labelClass: 'text-[#E6F4F1]' },
  { label: 'Лицензия', value: '№ Л041-01168-01/04465970', labelClass: 'text-[#D8F0FF]' },
  { label: 'Компания', value: 'ООО «ОртоДэй»', labelClass: 'text-[#F2B66D]' },
  { label: 'ИНН', value: '2308292060', labelClass: 'text-[#D8F0FF]' },
  { label: 'ОГРН', value: '1232300032580', labelClass: 'text-[#E6F4F1]' },
];

export default function Certification() {
  return (
    <section id="certification" className="py-16 md:py-24">
      <Container>
        <div
          className="overflow-hidden rounded-card border border-[#0d2236] p-8 shadow-card md:p-12"
          style={{ backgroundColor: '#102A43' }}
        >
          <div className="mb-6 md:mb-8">
            <h2
              data-section-title
              className="text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl"
            >
              Сертифицированные изделия и официальное сопровождение
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
              Продукция ОртоДэй для протезирования нижних конечностей прошла сертификацию.
              Компания работает с протезами голени и бедра, изделиями с вакуумным клапаном,
              замком полимерного чехла, педиленовым вкладышем и другими решениями.
            </p>
          </div>

          <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {trustItems.map((item) => (
              <StaggerItem key={item.label}>
                <div className="rounded-card-sm border border-white/15 bg-white/10 p-5 shadow-sm transition-colors hover:border-white/25 hover:bg-white/[0.14]">
                  <p
                    className={`text-xs font-semibold uppercase tracking-wide ${item.labelClass}`}
                  >
                    {item.label}
                  </p>
                  <p className="mt-2 font-semibold text-white">{item.value}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </Container>
    </section>
  );
}
