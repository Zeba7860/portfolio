import { FadeIn, SectionTag, SectionHeading } from '@/components';
import { Briefcase } from 'lucide-react';

interface TimelineEntry {
  role: string;
  company: string;
  period: string;
  description: string;
}

const TIMELINE: TimelineEntry[] = [
  {
    role: 'Business Development Intern',
    company: 'Dumosh Consulting Services',
    period: 'Dec 2025 — Present',
    description:
      'Working on business development activities including partnerships, communication, and growth initiatives while gaining practical exposure to entrepreneurship and industry collaboration.',
  },
  {
    role: 'B.Tech in Artificial Intelligence & Data Science',
    company: 'Sharad Institute Of Technology, College of Engineering, Ichalkaranji',
    period: '2022 — 2026',
    description:
      'Pursuing a bachelor’s degree focused on AI, Data Science, Data Analytics, and introductory Machine Learning — with hands-on academic projects addressing real-world problems.',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-white">
      <div className="section-container">
        <FadeIn className="text-center mb-16 md:mb-20">
          <SectionTag label="Experience" />
          <SectionHeading label="Where I've contributed." className="mx-auto" />
        </FadeIn>

        {/* Timeline */}
        <div className="relative mx-auto max-w-3xl">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-neutral-200 md:left-1/2 md:-translate-x-px" />

          <div className="space-y-12 md:space-y-16">
            {TIMELINE.map((entry, i) => (
              <FadeIn
                key={i}
                delay={i * 0.12}
                direction={i % 2 === 0 ? 'left' : 'right'}
                distance={30}
                className={`relative pl-16 md:w-1/2 ${
                  i % 2 === 0
                    ? 'md:pr-12 md:pl-0 md:text-right'
                    : 'md:pl-12 md:ml-auto md:text-left'
                }`}
              >
                {/* Dot */}
                <div
                  className={`absolute top-1 left-4 flex h-5 w-5 items-center justify-center rounded-full border-2 border-gold bg-white md:left-auto ${
                    i % 2 === 0 ? 'md:-right-2.5' : 'md:-left-2.5'
                  }`}
                >
                  <div className="h-2 w-2 rounded-full bg-gold" />
                </div>

                {/* Card */}
                <div className="group rounded-2xl border border-neutral-100 bg-neutral-50/50 p-6 transition-all duration-300 hover:border-gold/20 hover:shadow-lg hover:shadow-neutral-200/30">
                  <div className="mb-3 flex items-center gap-2 text-xs font-medium text-gold uppercase tracking-wider md:justify-end">
                    {i % 2 !== 0 && <Briefcase size={14} />}
                    <span>{entry.period}</span>
                    {i % 2 === 0 && <Briefcase size={14} />}
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-900">
                    {entry.role}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-neutral-400">
                    {entry.company}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-500">
                    {entry.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
