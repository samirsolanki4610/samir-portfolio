import { useScrollReveal } from '../../hooks/useScrollReveal';

/**
 * ComingSoonCard
 * --------------
 * Placeholder for the Projects section while real projects are still
 * being built. Mirrors ProjectCard's premium glass styling so swapping
 * these out for real ProjectCards later needs no layout changes.
 */
export default function ComingSoonCard({ icon: Icon, title, description, delay = 0 }) {
  const ref = useScrollReveal();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className="reveal group relative overflow-hidden rounded-2xl glass p-8
        flex flex-col items-center text-center gap-4
        transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40"
    >
      {/* Soft glow behind the icon, brightens slightly on hover */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-accent/10 to-transparent
          opacity-70 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div
        className="relative grid h-16 w-16 place-items-center rounded-2xl
          bg-gradient-to-br from-accent/20 to-amber/10 text-accent-soft
          transition-transform duration-300 group-hover:scale-110"
      >
        <Icon size={28} />
      </div>

      <h3 className="relative font-display text-lg font-semibold text-ink">
        {title}
      </h3>

      <p className="relative text-sm text-ink-muted leading-relaxed max-w-[22ch]">
        {description}
      </p>

      <span
        className="relative mt-2 inline-flex items-center gap-1.5 rounded-full
          border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-[11px]
          uppercase tracking-widest text-ink-faint cursor-not-allowed select-none"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-amber/70 animate-pulse" />
        Coming Soon
      </span>
    </div>
  );
}
