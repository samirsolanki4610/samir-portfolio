import {
  HiOutlineCodeBracket,
  HiOutlineRocketLaunch,
  HiOutlineLightBulb,
  HiOutlineSparkles,
} from 'react-icons/hi2';
import SectionHeading from '../ui/SectionHeading';
import ProjectCard from '../ui/ProjectCard';
import ComingSoonCard from '../ui/ComingSoonCard';
import { projects, comingSoonNote } from '../../data/siteData';

// Shown while `projects` in siteData.js is empty. Once real projects
// are added there, this section automatically switches to rendering
// real ProjectCards instead — no changes needed here.
const PLACEHOLDERS = [
  { icon: HiOutlineCodeBracket, title: 'React Project' },
  { icon: HiOutlineRocketLaunch, title: 'Full-Stack App' },
  { icon: HiOutlineLightBulb, title: 'Personal Build' },
  { icon: HiOutlineSparkles, title: 'Open Source' },
];

export default function Projects() {
  const hasProjects = projects.length > 0;

  return (
    <section id="projects" className="section">
      <SectionHeading
        index="03"
        label="Projects"
        title={hasProjects ? 'Selected work' : 'Projects — coming soon'}
        subtitle={
          hasProjects
            ? "A few projects I've enjoyed building recently."
            : comingSoonNote
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {hasProjects
          ? projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} delay={i * 80} />
            ))
          : PLACEHOLDERS.map((placeholder, i) => (
              <ComingSoonCard
                key={placeholder.title}
                icon={placeholder.icon}
                title={placeholder.title}
                description={comingSoonNote}
                delay={i * 80}
              />
            ))}
      </div>
    </section>
  );
}
