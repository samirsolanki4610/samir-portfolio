import { useEffect, useState } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

/**
 * SkillCard
 * ---------
 * Displays one skill category (e.g. "Frontend") with a list of skills.
 * Each skill has an animated progress bar that fills up to its `level`
 * once the card scrolls into view.
 */
export default function SkillCard({ category, skills, delay = 0 }) {
  const ref = useScrollReveal();
  // We track visibility separately (in plain React state) so we can
  // trigger the progress-bar width animation at the same moment the
  // card itself fades in.
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className="reveal glass rounded-2xl p-6 hover:border-accent/40 transition-colors duration-300"
    >
      <h3 className="font-display text-lg font-semibold text-ink mb-5">
        {category}
      </h3>

      <div className="space-y-3">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-ink-muted transition-all duration-300 hover:border-accent/40 hover:bg-white/10"
          >
            {skill.name}
          </div>
        ))}
      </div>
    </div>
  );
}
