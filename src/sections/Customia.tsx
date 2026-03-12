import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components';

export default function Customia() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="customia"
      ref={ref}
      className="relative overflow-hidden bg-neutral-950 py-28 md:py-36 lg:py-44"
    >
      {/* Subtle radial glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-gold/[0.04] blur-[120px]" />
      </div>

      <div className="section-container relative z-10 text-center">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-gold/20 bg-gold/5"
        >
          <img src="/customia-logo.png" alt="Customia" className="h-10 w-10 object-contain" />
        </motion.div>

        {/* Pre-heading */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.25em] text-gold/70"
        >
          Brand Highlight
        </motion.span>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mx-auto max-w-3xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl"
        >
          <span className="text-gradient-gold">Customia</span> — Redefining
          emotional gifting.
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-neutral-400"
        >
          Customia is a personalized jewelry brand focused on meaningful, customized
          pieces that celebrate emotions, stories, and individuality.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-10"
        >
          <Button
            href="https://customia.in"
            variant="gold"
            size="lg"
            external
          >
            Visit Customia <ArrowUpRight size={16} />
          </Button>
        </motion.div>

        {/* Decorative pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-3"
        >
          {[
            'Custom Jewelry',
            'Emotional Gifting',
            'Personalized Design',
            'Premium Craftsmanship',
          ].map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-gold/15 px-5 py-2 text-xs font-medium text-gold/60 tracking-wider"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
