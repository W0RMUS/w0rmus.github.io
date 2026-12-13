import type { ReactNode } from 'react';
import type { Role } from '../../content/career';
import { TagList } from '../Tag/Tag';
import './RoleCard.css';

interface RoleCardProps extends Role {
  /** Optional picture or animation shown on the right. */
  visual?: ReactNode;
}

/** A job: dates, title, company, summary, highlights and tech tags. */
export function RoleCard({
  years,
  current,
  title,
  company,
  summary,
  points,
  tags,
  visual
}: RoleCardProps) {
  return (
    <article className="role-card">
      <div className="role-card-when">
        <span className="role-card-years">{years}</span>
        {current && <span className="role-card-current">Current role</span>}
      </div>
      <div className="role-card-main">
        <h3 className="role-card-heading">
          <span className="role-card-title">{title}</span>
          <span className="role-card-company">{company}</span>
        </h3>
        <p className="role-card-summary">{summary}</p>
        <ul className="role-card-points">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <TagList tags={tags} tone="accent-2" />
      </div>
      {visual && <div className="role-card-visual">{visual}</div>}
    </article>
  );
}
