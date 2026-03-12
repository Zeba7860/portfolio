import {
  FadeIn,
  StaggerChildren,
  StaggerItem,
  SectionTag,
  SectionHeading,
} from '@/components';

const SKILLS = [
  'Artificial Intelligence (Academic Level)',
  'Data Science',
  'Data Analytics',
  'Machine Learning (Beginner)',
  'Entrepreneurship',
  'Business Development',
  'Public Speaking',
  'Communication & Collaboration',
];

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-white">
      <div className="section-container">
        <FadeIn className="text-center mb-14 md:mb-20">
          <SectionTag label="Skills" />
          <SectionHeading label="What I work with." className="mx-auto" />
        </FadeIn>

        <StaggerChildren
          staggerDelay={0.06}
          className="flex flex-wrap items-center justify-center gap-3 md:gap-4 max-w-2xl mx-auto"
        >
          {SKILLS.map((skill) => (
            <StaggerItem key={skill}>
              <span className="inline-block rounded-full border border-neutral-200 bg-neutral-50/80 px-5 py-2.5 text-sm font-medium text-neutral-700 transition-all duration-300 hover:border-gold/40 hover:bg-gold/5 hover:text-neutral-900 cursor-default">
                {skill}
              </span>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
