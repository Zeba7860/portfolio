import { FadeIn, SectionTag, SectionHeading } from '@/components';

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="section-container">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Image / Visual */}
          <FadeIn direction="left" className="order-2 lg:order-1">
            <div className="relative mx-auto max-w-md lg:max-w-none">

              {/* Layered glow rings behind the photo */}
              <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-gold/20 via-gold/5 to-transparent blur-2xl -z-10" />
              <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-gold/30 to-transparent opacity-40 -z-10" />

              {/* Photo frame */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-gold/20 shadow-2xl shadow-neutral-300/30">
                {/* Subtle warm colour-grade overlay */}
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-neutral-900/30 via-transparent to-transparent pointer-events-none" />
                <img
                  src="/profile.png"
                  alt="Profile"
                  className="h-full w-full object-cover object-top scale-[1.02] transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Bottom-right gold accent block */}
              <div className="absolute -bottom-5 -right-5 h-28 w-28 rounded-2xl bg-gradient-to-br from-gold/25 to-gold/5 border border-gold/15 -z-10" />

              {/* Top-left dot grid decoration */}
              <div className="absolute -top-6 -left-6 grid grid-cols-4 gap-1.5 -z-10 opacity-40">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div key={i} className="h-1.5 w-1.5 rounded-full bg-gold/60" />
                ))}
              </div>

            </div>
          </FadeIn>

          {/* Text */}
          <FadeIn direction="right" className="order-1 lg:order-2">
            <SectionTag label="About" />
            <SectionHeading label="Merging intelligence with entrepreneurship." />

            <div className="mt-8 space-y-5 text-neutral-500 leading-relaxed">
              <p>
                I'm an Artificial Intelligence &amp; Data Science (AIDS) Engineer
                 (2022–2026), with academic focus areas across AI, Data Science,
                Data Analytics, and introductory Machine Learning. While my coding
                journey is still growing, I've channelled it into academic projects
                that use AI to tackle real-world challenges.
              </p>
              <p>
                Alongside my studies, I am the founder of{' '}
                <a
                  href="https://customia.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold font-medium hover:underline underline-offset-4 transition-colors"
                >
                  Customia
                </a>
                , a personalized jewelry brand built around meaningful, customized
                designs — proof that entrepreneurship and technology can walk hand in hand.
              </p>
              <p>
                I'm confident, socially active, and love getting in front of an audience
                as a public speaker. I'm always eager to collaborate, build new projects,
                and explore ideas at the intersection of technology and creativity.
              </p>
            </div>

            {/* Mini stats */}
            <div className="mt-10 grid grid-cols-3 gap-8">
              {[
                { value: '2026', label: 'Graduating' },
                { value: '2+', label: 'Projects Built' },
                { value: '1', label: 'Brand Founded' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-neutral-900 md:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-neutral-400 uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
