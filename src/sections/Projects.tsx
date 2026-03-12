import { StaggerChildren, StaggerItem, FadeIn, SectionTag, SectionHeading } from '@/components';
import { Brain, FlaskConical, Cpu, ExternalLink } from 'lucide-react';
import { type ReactNode } from 'react';

interface Project {
  icon: ReactNode;
  category: string;
  title: string;
  description: string;
  tags: string[];
  link?: string;
}

const PROJECTS: Project[] = [
  {
    icon: <Brain size={24} className="text-gold" />,
    category: 'AI Project',
    title: 'AI Integrated Speaking Eye',
    description:
      'An assistive technology project designed for visually impaired and blind individuals. The system helps interpret surroundings and provide voice-based feedback to support navigation and awareness.',
    tags: ['AI', 'Assistive Tech', 'Python', 'DIPEX 2025'],
  },
  {
    icon: <Cpu size={24} className="text-gold" />,
    category: 'Academic Project',
    title: 'Attendance System for Blind People',
    description:
      'A concept project designed to help visually impaired individuals mark attendance independently using assistive technology.',
    tags: ['AI', 'Assistive Tech', 'Concept'],
  },
  {
    icon: <FlaskConical size={24} className="text-gold" />,
    category: 'Entrepreneurship',
    title: 'Customia',
    description:
      'Founder of Customia — a custom jewelry brand focused on personalized designs and emotional gifting.',
    tags: ['Jewelry', 'Branding', 'Entrepreneurship'],
    link: 'https://customia.in',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="section-container">
        <FadeIn className="text-center mb-16 md:mb-20">
          <SectionTag label="Projects" />
          <SectionHeading label="Things I've built." className="mx-auto" />
          <p className="mt-4 mx-auto max-w-lg text-neutral-500">
            Academic and entrepreneurship projects focused on AI-powered assistive
            technology and meaningful design.
          </p>
        </FadeIn>

        <StaggerChildren
          staggerDelay={0.08}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {PROJECTS.map((project, i) => (
            <StaggerItem key={i}>
              <div className="group relative flex h-full flex-col rounded-2xl border border-neutral-200/60 bg-white p-6 transition-all duration-400 hover:-translate-y-1 hover:border-gold/30 hover:shadow-xl hover:shadow-neutral-200/40">
                {/* Icon */}
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-50 transition-colors group-hover:bg-gold/10">
                  {project.icon}
                </div>

                {/* Category */}
                <span className="mb-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-neutral-400">
                  {project.category}
                </span>

                {/* Title */}
                <h3 className="text-lg font-semibold text-neutral-900">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-500">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-neutral-50 px-3 py-1 text-[11px] font-medium text-neutral-500 transition-colors group-hover:bg-gold/5 group-hover:text-gold-dark"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* External link indicator */}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-5 right-5 text-neutral-300 transition-colors hover:text-gold"
                    aria-label={`Visit ${project.title}`}
                  >
                    <ExternalLink size={16} />
                  </a>
                )}
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
