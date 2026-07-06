import { useEffect, useRef, useState } from 'react';

/**
 * CountUp
 * -------
 * Animates a number from 0 up to `value` once it scrolls into view.
 * Used for the small stats in the About section. Instantly shows the
 * final value for users who've asked for reduced motion.
 */
export default function CountUp({ value, suffix = '', duration = 1400 }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const start = performance.now();
        const from = 0;

        const tick = (now) => {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // easeOutCubic — fast start, gentle settle
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(from + (value - from) * eased));
          if (progress < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, duration]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}
