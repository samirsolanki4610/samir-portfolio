import { HiOutlineExternalLink, HiOutlineCode } from 'react-icons/hi';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function ProjectCard({ project, delay = 0 }) {
  const ref = useScrollReveal();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className="reveal group relative overflow-hidden rounded-2xl glass
        transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40"
    >
      {/* Image with a zoom-on-hover effect */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Dark gradient overlay so text/icons stay readable, and it
            brightens slightly on hover to reveal the action buttons */}
        <div className="absolute inset-0 bg-gradient-to-t from-base/90 via-base/10 to-transparent" />

        {/* Action buttons — hidden until the card is hovered */}
        <div className="absolute right-4 top-4 flex gap-2 opacity-0 translate-y-[-8px] transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          <a
            href={project.liveUrl}
            aria-label={`View live demo of ${project.title}`}
            className="grid h-9 w-9 place-items-center rounded-full bg-base/80 text-ink backdrop-blur-sm hover:bg-accent hover:text-white transition-colors"
          >
            <HiOutlineExternalLink size={16} />
          </a>
          <a
            href={project.codeUrl}
            aria-label={`View source code of ${project.title}`}
            className="grid h-9 w-9 place-items-center rounded-full bg-base/80 text-ink backdrop-blur-sm hover:bg-accent hover:text-white transition-colors"
          >
            <HiOutlineCode size={16} />
          </a>
        </div>
      </div>

      {/* Card body */}
      <div className="p-6">
        <h3 className="font-display text-lg font-semibold text-ink group-hover:text-accent-soft transition-colors">
          {project.title}
        </h3>
        <p className="mt-2 text-sm text-ink-muted leading-relaxed">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/5 px-3 py-1 font-mono text-[11px] text-ink-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
