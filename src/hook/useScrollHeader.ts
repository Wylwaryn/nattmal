import { useEffect, useState, useRef } from 'react';

const useScrollHeader = (headerRef: React.RefObject<HTMLElement | null>, isManualScrolling = false) => {
  const [translateY, setTranslateY] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);
  const scrollTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!headerRef.current || isManualScrolling) return;

      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY.current;
      const headerHeight = headerRef.current.offsetHeight;

      setTranslateY(prev => {
        let next = prev - delta;
        next = Math.min(Math.max(next, -headerHeight), 0);
        return next;
      });
      setIsScrolled(window.scrollY > 100);

      lastScrollY.current = currentScrollY;
      setIsScrolling(true);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, [headerRef, isManualScrolling]);

  useEffect(() => {
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);

    scrollTimeout.current = setTimeout(() => {
      if (!headerRef.current || isManualScrolling) return;

      const headerHeight = headerRef.current.offsetHeight;
      const visiblePart = headerHeight + translateY;
      const visibleRatio = visiblePart / headerHeight;

      // SNAP vers le haut si > 50% visible
      // SNAP vers le bas si < 50% visible
      setTranslateY(visibleRatio < 0.5 ? -headerHeight : 0);
      setIsScrolling(false);
    }, 150);

    return () => {
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, [translateY, headerRef, isManualScrolling]);

  return {
    transform: `translateY(${translateY}px)`,
    isScrolling,
    isScrolled,
  };
};

export default useScrollHeader;
