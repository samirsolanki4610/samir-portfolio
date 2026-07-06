import { useEffect, useRef } from 'react';

/**
 * useScrollReveal
 * ----------------
 * Returns a `ref`. Attach it to any element with the `.reveal` CSS class
 * (defined in index.css). When that element scrolls into view, this hook
 * adds the `is-visible` class, which triggers the fade/slide-in transition.
 *
 * Why IntersectionObserver instead of listening to scroll events?
 * IntersectionObserver is more performant — the browser tells us when
 * an element enters the viewport, instead of us checking on every
 * single scroll pixel.
 */
export function useScrollReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          // Stop watching once revealed — we don't need to hide it again
          observer.unobserve(el);
        }
      },
      {
        threshold: 0.15, // trigger when 15% of the element is visible
        ...options,
      }
    );

    observer.observe(el);

    // Cleanup: stop observing if the component unmounts
    return () => observer.disconnect();
  }, [options]);

  return ref;
}
