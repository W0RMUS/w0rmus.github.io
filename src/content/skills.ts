import type { IconName } from '../components/Icon/Icon';
import type { SkillCardTone } from '../components/SkillCard/SkillCard';

export interface SkillGroup {
  name: string;
  label: string;
  blurb: string;
  items: string[];
  tone: SkillCardTone;
  /** Icon shown next to the name, from components/Icon. */
  icon: IconName;
}

export const skillsHeading = 'What I work with.';

export const skillGroups: SkillGroup[] = [
  {
    name: 'Frontend',
    label: 'Daily',
    blurb: 'Typed, accessible interfaces that work on any screen.',
    items: ['TypeScript', 'React', 'Responsive UI', 'Accessibility'],
    tone: 'violet',
    icon: 'screens'
  },
  {
    name: 'Backend',
    label: 'Daily',
    blurb: 'JVM services and APIs built to be reliable under real-world load.',
    items: ['Kotlin', 'Java', 'Python', 'REST APIs', 'SQL'],
    tone: 'indigo',
    icon: 'server'
  },
  {
    name: 'AI & agents',
    label: 'Up to date',
    blurb:
      'Following agentic workflows and best practices closely, and using AI tools to work faster without cutting corners.',
    items: ['Agentic workflows', 'Coding agents', 'MCP', 'Evals', 'Python'],
    tone: 'light',
    icon: 'sparkles'
  }
];
