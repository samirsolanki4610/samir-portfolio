import SectionHeading from '../ui/SectionHeading';
import SkillCard from '../ui/SkillCard';
import { skillGroups } from '../../data/siteData';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeading
        index="02"
        label="Skills"
        title="Tools I work with"
        subtitle="A collection of the technologies, frameworks, AI tools, and developer tools I use to build modern web applications."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillGroups.map((group, i) => (
          <SkillCard
            key={group.category}
            category={group.category}
            skills={group.skills}
            delay={i * 100} // stagger each card's reveal slightly
          />
        ))}
      </div>
    </section>
  );
}
