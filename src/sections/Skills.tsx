import { Section } from '../components/Section/Section';
import { SkillCard } from '../components/SkillCard/SkillCard';
import { skillGroups, skillsHeading } from '../content/skills';
import './Skills.css';

export function Skills() {
  return (
    <Section id="skills" heading={skillsHeading} snap="center">
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <SkillCard key={group.name} {...group} />
        ))}
      </div>
    </Section>
  );
}
