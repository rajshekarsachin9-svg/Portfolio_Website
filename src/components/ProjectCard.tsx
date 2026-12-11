import { ArrowUpRight, Maximize2 } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { Tilt3D } from './Tilt3D';

interface ProjectCardProps {
  project: ProjectItem;
  onInspect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onInspect }: ProjectCardProps) {
  const primaryHref = project.liveUrl ?? project.link;

  return (
    <Tilt3D
      as="article"
      className={`portfolio-project-card ${project.featured ? 'portfolio-project-featured' : ''}`}
      data-project-id={project.id}
      intensity={7}
    >
      <div className="portfolio-project-top">
        <div className="portfolio-project-meta">
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{project.year}</span>
        </div>
        <div className="portfolio-project-actions">
          <button
            type="button"
            className="portfolio-project-inspect"
            onClick={() => onInspect(project)}
            aria-label={`Inspect details for ${project.title}`}
          >
            <Maximize2 size={13} aria-hidden="true" />
            <span>Details</span>
          </button>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="portfolio-project-link"
              aria-label={`Open live app for ${project.title}`}
            >
              <span>Live</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="portfolio-project-link"
            aria-label={`Open GitHub repository for ${project.title}`}
          >
            <span>{project.liveUrl ? 'GitHub' : 'Repo'}</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>

      <h3 className="portfolio-project-title">
        <a href={primaryHref} target="_blank" rel="noreferrer">
          {project.title}
        </a>
      </h3>

      <p className="portfolio-project-desc">{project.summary}</p>

      <p className="portfolio-project-stack">{project.tags.join(' · ')}</p>
    </Tilt3D>
  );
}
