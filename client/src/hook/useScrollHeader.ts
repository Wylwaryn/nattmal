import { useEffect, useState } from "react";

const useScrollHeader = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ⚠️ Valeur plus basse pour réagir tout de suite
  const maxScroll = 1; // ← déclenche dès qu'on bouge
  const shrinkProgress = Math.min(scrollY / maxScroll, 1); // donc soit 0 soit 1

  return { shrinkProgress };
};

export default useScrollHeader;
