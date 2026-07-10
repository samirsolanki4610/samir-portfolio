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
          <p className="text-ink-muted leading-8">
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
        className="reveal glass rounded-3xl p-8"
      >
        <h3 className="text-xl font-semibold text-ink mb-6">
          Beyond Coding
        </h3>

        <div className="space-y-4">
          {[
            "🏏 Playing Cricket",
            "🏋️ Staying Active Through Fitness",
            "📚 Exploring New Technologies",
            "💡 Solving Real-World Problems",
            "🌱 Personal Growth",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center rounded-xl bg-white/5 px-4 py-3"
            >
              <span className="text-ink-muted">{item}</span>
            </div>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}
