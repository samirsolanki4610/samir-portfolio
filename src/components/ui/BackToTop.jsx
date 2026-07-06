import { useEffect, useState } from 'react';
import { HiOutlineArrowUp } from 'react-icons/hi';
import Magnetic from './Magnetic';

/**
 * BackToTop
 * ---------
 * A floating button that fades/scales into view once the user has
 * scrolled a bit, and smooth-scrolls back to the hero on click.
 */
export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 480);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className={`fixed bottom-6 right-6 z-40 transition-all duration-300 ease-out ${
        isVisible
          ? 'opacity-100 scale-100 translate-y-0'
          : 'pointer-events-none opacity-0 scale-75 translate-y-3'
      }`}
    >
      <Magnetic strength={0.3}>
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="grid h-11 w-11 place-items-center rounded-full glass text-ink-muted
            hover:text-accent-soft hover:border-accent/40 transition-colors duration-200
            shadow-lg shadow-black/10"
        >
          <HiOutlineArrowUp size={18} />
        </button>
      </Magnetic>
    </div>
  );
}
