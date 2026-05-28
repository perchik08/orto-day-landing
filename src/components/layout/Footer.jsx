import Container from '../ui/Container';
import Logo from '../ui/Logo';
import { navigation } from '../../data/navigation';
import { scrollToSection } from '../../utils/scrollTo';

export default function Footer() {
  const handleNav = (e, href) => {
    e.preventDefault();
    scrollToSection(href);
  };

  return (
    <footer
      className="border-t border-[#E1E7E3] py-12 md:py-16"
      style={{
        background:
          'linear-gradient(135deg, #E6F4F1 0%, #EDF1EE 42%, #F7F8F6 72%, #FFF4E6 100%)',
      }}
    >
      <Container>
        <div className="mb-10 flex flex-col gap-8 md:flex-row md:justify-between">
          <Logo size="sm" />
          <nav className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3 md:grid-cols-4">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNav(e, item.href)}
                className="text-sm font-medium text-[#243B53] transition-colors hover:text-[#1F7A6D]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <p className="mb-6 text-xs leading-relaxed text-[#667085]">
          Обращаем ваше внимание на то, что данный интернет-сайт, а также вся информация о
          товарах и ценах, предоставленная на нем, носит исключительно информационный
          характер и ни при каких условиях не является публичной офертой, определяемой
          положениями статьи 437 Гражданского кодекса Российской Федерации.
        </p>

        <p className="text-sm font-medium text-[#17211D]/80">
          © 2024–2026 ООО «ОртоДэй». Все права защищены.
        </p>
      </Container>
    </footer>
  );
}
