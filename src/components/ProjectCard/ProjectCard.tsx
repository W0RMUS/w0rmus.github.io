import type { Project } from '../../content/projects';
import { Button } from '../Button/Button';
import { TagList } from '../Tag/Tag';
import './ProjectCard.css';

/** One project: screenshot, tags, title, description and repo link. */
export function ProjectCard({ title, body, tags, url, image }: Project) {
  return (
    <article className="project-card">
      <div className="project-card-media washed">
        {image && <img src={image} alt="" loading="lazy" />}
      </div>
      <TagList tags={tags} tone="accent-2" />
      <h3 className="project-card-title">{title}</h3>
      <p className="project-card-body">{body}</p>
      <div className="project-card-links">
        <Button href={url} variant="ghost">
          View on GitHub<span className="visually-hidden">: {title}</span>
        </Button>
      </div>
    </article>
  );
}
