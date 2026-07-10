import { FiLinkedin, FiGithub,FiMail } from 'react-icons/fi';
import { personalInfo } from '../../data/siteData';

export default function Footer() {
  const year = new Date().getFullYear();

  // Only render links for socials that actually have a value — avoids
  // pointing visitors to placeholder/empty profiles.
  const socialLinks = [
    personalInfo.socials.linkedin && {
      icon: FiLinkedin,
      href: personalInfo.socials.linkedin,
      label: 'LinkedIn',
    },
        personalInfo.socials.github && {
      icon: FiGithub,
      href: personalInfo.socials.github,
      label: 'Github',
    },
    personalInfo.email && {
      icon: FiMail,
      href: `mailto:${personalInfo.email}`,
      label: 'Email',
    },
  ].filter(Boolean);

  return (
    <footer className="border-t border-white/10">
      <div className="section flex flex-col sm:flex-row items-center justify-between gap-6 !py-10">
        <p className="text-sm text-ink-muted">
          © {year} {personalInfo.name}. Designed & Developed by Samir Solanki.
        </p>

        <div className="flex items-center gap-4">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noreferrer' : undefined}
              className="group relative text-ink-muted hover:text-accent-soft transition-colors"
            >
              <Icon size={18} />
              <span className="absolute -bottom-1 left-1/2 h-px w-0 -translate-x-1/2 bg-accent-soft transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
