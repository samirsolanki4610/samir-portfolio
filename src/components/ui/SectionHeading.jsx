/**
 * SectionHeading
 * --------------
 * A reusable heading block: a small mono "eyebrow" label (e.g. "02 — Skills")
 * above a large display-font title. Reused across About/Skills/Projects/etc.
 * so every section stays visually consistent.
 *
 * Props:
 *  - index: the section number, shown in the eyebrow (e.g. "02")
 *  - label: the eyebrow text (e.g. "Skills")
 *  - title: the big heading text
 *  - subtitle: optional supporting sentence under the title
 */
export default function SectionHeading({ index, label, title, subtitle }) {
  return (
    <div className="mb-12 sm:mb-16">
      <p className="section-eyebrow">
        {index} — {label}
      </p>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-ink tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-xl text-ink-muted text-base sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
