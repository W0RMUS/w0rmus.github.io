import type { Milestone as MilestoneData } from '../../content/athletics';
import { Tag } from '../Tag/Tag';
import './Milestone.css';

/** Medals and personal bests get the violet marker and tag. */
const isBig = (kind: MilestoneData['kind']) =>
  kind === 'Medal' || kind === 'PB';

/** One stop on the athletics timeline: photo, year, kind and story. */
export function Milestone({
  year,
  kind,
  title,
  detail,
  body,
  image
}: MilestoneData) {
  const big = isBig(kind);

  return (
    <li className={`milestone${big ? ' milestone--big' : ''}`}>
      <span className="milestone-marker" aria-hidden="true" />
      <article className="milestone-card">
        <div className="milestone-photo washed">
          {image && <img src={image} alt="" loading="lazy" />}
        </div>
        <div className="milestone-text">
          <span className="milestone-meta">
            <span className="milestone-year">{year}</span>
            <Tag tone={big ? 'accent' : 'neutral'}>{kind}</Tag>
          </span>
          <h3 className="milestone-title">{title}</h3>
          <span className="milestone-detail">{detail}</span>
          <p className="milestone-body">{body}</p>
        </div>
      </article>
    </li>
  );
}

/** Vertical timeline of milestones, oldest first. */
export function Timeline({ milestones }: { milestones: MilestoneData[] }) {
  return (
    <ol className="timeline">
      {milestones.map((m) => (
        <Milestone key={`${m.year}-${m.title}`} {...m} />
      ))}
    </ol>
  );
}
