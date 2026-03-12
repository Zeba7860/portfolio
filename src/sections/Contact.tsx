import { FadeIn, Button, SectionTag, SectionHeading } from '@/components';
import { Mail, Linkedin, ArrowUpRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="section-padding">
      <div className="section-container">
        <div className="mx-auto max-w-2xl text-center">
          <FadeIn>
            <SectionTag label="Contact" />
            <SectionHeading label="Let's connect." className="mx-auto" />
            <p className="mt-4 text-neutral-500 leading-relaxed">
              Open to collaborations, innovative projects, and meaningful opportunities
              in AI, data, and entrepreneurship.
            </p>
          </FadeIn>

          {/* Links */}
          <FadeIn delay={0.2}>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button
                href="mailto:khakhuzeba@gmail.com"
                variant="primary"
                size="lg"
              >
                <Mail size={16} /> Send an Email
              </Button>
              <Button
                href="https://linkedin.com/in/zebakhakhu"
                variant="secondary"
                size="lg"
                external
              >
                <Linkedin size={16} /> LinkedIn
              </Button>
            </div>
          </FadeIn>

          {/* Customia plug */}
          <FadeIn delay={0.35}>
            <div className="mt-14 rounded-2xl border border-neutral-200/60 bg-white p-6 text-left sm:flex sm:items-center sm:justify-between sm:gap-6">
              <div>
                <p className="text-sm font-semibold text-neutral-900">
                  Check out Customia
                </p>
                <p className="mt-1 text-sm text-neutral-400">
                  Personalized jewelry for meaningful moments.
                </p>
              </div>
              <a
                href="https://customia.in"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 sm:mt-0 flex items-center gap-1 text-sm font-medium text-gold hover:text-gold-dark transition-colors whitespace-nowrap"
              >
                customia.in <ArrowUpRight size={14} />
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
