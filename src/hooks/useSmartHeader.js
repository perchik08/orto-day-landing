import { useCallback, useEffect, useRef, useState } from 'react';

const SCROLL_THRESHOLD = 80;
const SCROLL_DELTA = 6;

export function useSmartHeader() {
  const [scrollY, setScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMouseNearTop, setIsMouseNearTop] = useState(false);
  const lastY = useRef(0);
  const ticking = useRef(false);

  const isAtTop = scrollY < SCROLL_THRESHOLD;
  const isVisible = isAtTop || !isHidden || isMouseNearTop;

  const handleScroll = useCallback(() => {
    if (ticking.current) return;
    ticking.current = true;

    requestAnimationFrame(() => {
      const y = window.scrollY;
      const delta = y - lastY.current;

      setScrollY(y);
      setIsScrolled(y > SCROLL_THRESHOLD);

      if (y < SCROLL_THRESHOLD) {
        setIsHidden(false);
      } else if (delta > SCROLL_DELTA) {
        setIsHidden(true);
      } else if (delta < -SCROLL_DELTA) {
        setIsHidden(false);
      }

      lastY.current = y;
      ticking.current = false;
    });
  }, []);

  useEffect(() => {
    lastY.current = window.scrollY;
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const onTopZoneEnter = useCallback(() => setIsMouseNearTop(true), []);

  const onTopZoneLeave = useCallback(() => {
    setIsMouseNearTop(false);
    if (window.scrollY >= SCROLL_THRESHOLD) {
      setIsHidden(true);
    }
  }, []);

  return {
    scrollY,
    isScrolled,
    isHidden,
    isMouseNearTop,
    isVisible,
    isAtTop,
    onTopZoneEnter,
    onTopZoneLeave,
  };
}
