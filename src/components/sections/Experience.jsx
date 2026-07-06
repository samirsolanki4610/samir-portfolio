import { useScrollReveal } from '../../hooks/useScrollReveal';
import SectionHeading from '../ui/SectionHeading';
import { education } from '../../data/siteData';

// One row of the timeline. Pulled into its own small component so the
// `useScrollReveal` hook can be called once per item (hooks must be
// called inside a component, not inside a .map() directly).
function TimelineItem({ item, isLast }) {
  const ref = useScrollReveal();

  return (
    <div ref={ref} className="reveal relative flex gap-6 pb-12 last:pb-0">
      {/* Timeline rail: a dot + connecting line */}
      <div className="flex flex-col items-center">
        <span className="h-3 w-3 shrink-0 rounded-full bg-accent shadow-[0_0_12px_2px_theme(colors.accent.DEFAULT)]" />
        {!isLast && <span className="mt-2 w-px flex-1 bg-white/10" />}
      </div>

      {/* Content */}
      <div className="flex-1 -translate-y-1">
        <p className="font-mono text-xs uppercase tracking-widest text-accent-soft">
          {item.period}
        </p>
        <h3 className="mt-2 font-display text-lg sm:text-xl font-semibold text-ink">
          {item.role}
        </h3>
        <p className="text-sm text-ink-muted">{item.company}</p>
        <p className="mt-2 max-w-lg text-sm text-ink-muted leading-relaxed">
          {item.description}
        </p>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeading
        index="04"
        label="Education"
        title="Where I've studied"
        subtitle="My academic journey so far."
      />

      <div className="max-w-2xl">
        {education.map((item, i) => (
          <TimelineItem
            key={item.id}
            item={item}
            isLast={i === education.length - 1}
          />
        ))}
      </div>
    </section>
  );
}
