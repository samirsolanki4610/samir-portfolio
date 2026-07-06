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

      <div className="space-y-4">
        {skills.map((skill) => (
          <div key={skill.name}>
            <div className="mb-1.5 flex justify-between text-sm">
              <span className="text-ink-muted">{skill.name}</span>
              <span className="font-mono text-xs text-accent-soft">{skill.level}%</span>
            </div>
            {/* Progress bar track */}
            <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
              {/* Progress bar fill — width animates from 0 to `level`% only
                  once the card is visible, using a CSS transition */}
              <div
                className="h-full rounded-full bg-gradient-to-r from-accent to-amber transition-all duration-1000 ease-out"
                style={{ width: isVisible ? `${skill.level}%` : '0%' }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
