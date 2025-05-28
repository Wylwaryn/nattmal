// hook/useSectionInView.ts
import { useEffect, useState } from "react";

export const useSectionInView = (id: string) => {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const section = document.getElementById(id);
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.5 } // visible à 50%
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [id]);

  return inView;
};
