import { Tag } from '../Tag/Tag';
import './SkillCard.css';

export type SkillCardTone = 'violet' | 'indigo' | 'light';

interface SkillCardProps {
  name: string;
  label: string;
  blurb: string;
  items: string[];
  tone: SkillCardTone;
}

/** A colored card listing one group of skills, with a hover lift. */
export function SkillCard({ name, label, blurb, items, tone }: SkillCardProps) {
  return (
    <article className={`skill-card skill-card--${tone}`}>
      <div className="skill-card-head">
        <h3 className="skill-card-title">{name}</h3>
        <Tag tone={tone === 'indigo' ? 'accent-2' : 'accent'}>{label}</Tag>
      </div>
      <p className="skill-card-blurb">{blurb}</p>
      <ul className="skill-chips">
        {items.map((item) => (
          <li key={item} className="skill-chip">
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}
