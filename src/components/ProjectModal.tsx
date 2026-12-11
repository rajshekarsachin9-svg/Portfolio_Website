import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { Tilt3D } from './Tilt3D';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="project-modal-backdrop"
      role="presentation"
      onClick={onClose}
    >
      <Tilt3D
        as="div"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="project-modal-dialog"
        intensity={4}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="project-modal-header">
          <div className="project-modal-meta">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>
          <button
            type="button"
            className="project-modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
        </div>

        <h3 id="project-modal-title" className="project-modal-title">
          {project.title}
        </h3>
        <p className="project-modal-summary">{project.summary}</p>

        <div className="project-modal-highlights">
          <p className="project-modal-subhead">Key Highlights</p>
          <ul>
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <p className="project-modal-stack">{project.tags.join(' · ')}</p>

        <div className="project-modal-actions">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="portfolio-btn-primary"
            >
              <span>Visit Live App</span>
              <ArrowUpRight size={16} />
            </a>
          )}
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className={project.liveUrl ? 'portfolio-btn-ghost' : 'portfolio-btn-primary'}
          >
            <span>View Source on GitHub</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </Tilt3D>
    </div>
  );
}
