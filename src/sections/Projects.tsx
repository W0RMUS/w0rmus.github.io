import { ProjectCard } from '../components/ProjectCard/ProjectCard';
import { Section } from '../components/Section/Section';
import { projects, projectsHeading } from '../content/projects';
import './Projects.css';

export function Projects() {
  return (
    <Section id="projects" heading={projectsHeading} align="top">
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </Section>
  );
}
