import { useEffect, useState } from 'react';

const SECTIONS = [
  'hero',
  'about',
  'experience',
  'projects',
  'customia',
  'skills',
  'contact',
] as const;

export type SectionId = (typeof SECTIONS)[number];

export function useActiveSection() {
  const [active, setActive] = useState<SectionId>('hero');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActive(visible[0].target.id as SectionId);
        }
      },
      { threshold: [0.2, 0.5, 0.8], rootMargin: '-80px 0px -20% 0px' },
    );

    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return { active, sections: SECTIONS };
}
