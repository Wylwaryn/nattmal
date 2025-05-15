import { useEffect, useState, useRef } from "react";

const useScrollHeader = (
  headerRef: React.RefObject<HTMLElement | null>,
  isManualScrolling = false
) => {
  const [translateY, setTranslateY] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const lastScrollY = useRef(0);
  const scrollTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // 1. Premier useEffect : écoute le scroll
  useEffect(() => {
    const handleScroll = () => {
      if (!headerRef.current) return;
      if (isManualScrolling) return;

      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY.current;
      const headerHeight = headerRef.current.offsetHeight;

      setTranslateY((prev) => {
        let next = prev - delta;
        next = Math.min(Math.max(next, -headerHeight), 0);
        return next;
      });

      lastScrollY.current = currentScrollY;
      setIsScrolling(true);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, [headerRef, isManualScrolling]);

  // 2. Deuxième useEffect : écoute translateY et décide quand snap
  useEffect(() => {
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);

    scrollTimeout.current = setTimeout(() => {
      if (!headerRef.current) return;
      if (isManualScrolling) return;

      const headerHeight = headerRef.current.offsetHeight;
      const visiblePart = headerHeight + translateY;
      const visibleRatio = visiblePart / headerHeight;

      if (window.scrollY < headerHeight*0.75) {
        setTranslateY(0); // Toujours visible si on est en haut
      } else if (visibleRatio < 0.5) {
        setTranslateY(-headerHeight); // Cacher
      } else {
        setTranslateY(0); // Réafficher
      }

      setIsScrolling(false);
    }, 150);

    return () => {
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, [translateY, headerRef, isManualScrolling]);
  return {
    transform: `translateY(${translateY}px)`,
    isScrolling,
  };
};

export default useScrollHeader;
