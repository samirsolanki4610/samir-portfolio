import { useEffect, useRef, useState } from 'react';
import { HiOutlineSun, HiOutlineMoon, HiOutlineMenu, HiOutlineX } from 'react-icons/hi';
import { useTheme } from '../../context/ThemeContext';
import Magnetic from '../ui/Magnetic';

// The sections we link to. `href` matches the `id` we'll give each
// <section> in App.jsx, so clicking a link smooth-scrolls to it.
const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');
  const lastScrollY = useRef(0);

  // Add a subtle background/shadow once scrolled, and hide the navbar
  // while scrolling down (past a small threshold) / reveal it again
  // as soon as the user scrolls back up — a common premium-portfolio touch.
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 20);

      if (currentY > lastScrollY.current && currentY > 160) {
        setIsHidden(true); // scrolling down — hide
      } else {
        setIsHidden(false); // scrolling up — show
      }
      lastScrollY.current = currentY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll-spy: highlight whichever section is currently in view.
  useEffect(() => {
    const sectionIds = ['home', ...NAV_LINKS.map((l) => l.href.slice(1))];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu whenever a link is clicked
  const handleLinkClick = () => setIsMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-3' : 'py-5'
      } ${isHidden ? '-translate-y-[130%]' : 'translate-y-0'}`}
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full
          px-5 sm:px-6 transition-all duration-300 ${
            isScrolled ? 'glass py-2 mx-4 sm:mx-6 lg:mx-auto' : 'py-2'
          }`}
      >
        {/* Logo / initials mark */}
        <a
          href="#home"
          className="font-display text-lg font-semibold text-ink tracking-tight"
        >
          SS<span className="text-accent">.</span>
        </a>

        {/* Desktop links — hidden on small screens */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <li key={link.href} className="relative">
                <a
                  href={link.href}
                  className={`group relative text-sm transition-colors duration-200 ${
                    isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {link.label}
                  {/* Animated underline: full width when active, grows from
                      center on hover otherwise */}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-accent transition-all duration-300 ${
                      isActive
                        ? 'w-full'
                        : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right side: theme toggle + mobile menu button */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark / light theme"
            className="grid h-9 w-9 place-items-center rounded-full border border-white/10
              text-ink-muted hover:text-accent hover:border-accent/50 transition-colors duration-200"
          >
            {theme === 'dark' ? <HiOutlineSun size={18} /> : <HiOutlineMoon size={18} />}
          </button>

          <Magnetic className="hidden sm:inline-block" strength={0.25}>
            <a href="#contact" className="btn-primary !py-2 !px-5 text-sm">
              Let's talk
            </a>
          </Magnetic>

          {/* Hamburger — only visible on mobile */}
          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="md:hidden grid h-9 w-9 place-items-center rounded-full border border-white/10 text-ink"
          >
            {isMenuOpen ? <HiOutlineX size={20} /> : <HiOutlineMenu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      <div
        className={`md:hidden mx-4 mt-2 overflow-hidden rounded-2xl glass transition-all duration-300 ${
          isMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col p-4 gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={handleLinkClick}
                className={`block rounded-lg px-3 py-2.5 transition-colors ${
                  activeHref === link.href
                    ? 'text-ink bg-white/5'
                    : 'text-ink-muted hover:text-ink hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
