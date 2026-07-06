import { useScrollReveal } from '../../hooks/useScrollReveal';
import SectionHeading from '../ui/SectionHeading';
import CountUp from '../ui/CountUp';
import { aboutText, aboutStats } from '../../data/siteData';

export default function About() {
  // Each element that should "reveal" on scroll gets its own ref
  // from this hook, plus the `reveal` class in its JSX.
  const textRef = useScrollReveal();
  const cardRef = useScrollReveal();

  return (
    <section id="about" className="section">
      <SectionHeading index="01" label="About" title="A little about me" />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.8fr] gap-14 items-start">
        {/* Left: bio text */}
        <div ref={textRef} className="reveal space-y-5">
          <p className="text-xl sm:text-2xl text-ink leading-relaxed">
            {aboutText.intro}
          </p>
          {aboutText.paragraphs.map((paragraph, i) => (
            <p key={i} className="text-ink-muted leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Right: a simple stat card, glassmorphism styled */}
        <div
          ref={cardRef}
          className="reveal glass rounded-3xl p-8 grid grid-cols-2 gap-6"
        >
          {aboutStats.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-3xl font-semibold text-accent">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-sm text-ink-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
