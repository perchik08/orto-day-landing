import { getLenis } from '../hooks/useLenis';

const HEADER_OFFSET = -110;
const HIGHLIGHT_MS = 1500;

export function highlightSection(element) {
  if (!element) return;

  element.classList.add('section-highlight');

  const title = element.querySelector('[data-section-title]');
  if (title) title.classList.add('section-title-highlight');

  window.setTimeout(() => {
    element.classList.remove('section-highlight');
    title?.classList.remove('section-title-highlight');
  }, HIGHLIGHT_MS);
}

export function scrollToSection(href, onDone) {
  const id = href.replace('#', '');
  const el = document.getElementById(id);

  if (!el) {
    onDone?.();
    return;
  }

  const afterScroll = () => {
    highlightSection(el);
    onDone?.();
  };

  const lenis = getLenis();

  if (lenis) {
    lenis.scrollTo(el, {
      offset: HEADER_OFFSET,
      duration: 1.1,
      onComplete: afterScroll,
    });
    return;
  }

  const top = el.getBoundingClientRect().top + window.scrollY + HEADER_OFFSET;
  window.scrollTo({ top, behavior: 'smooth' });

  window.setTimeout(afterScroll, 700);
}
