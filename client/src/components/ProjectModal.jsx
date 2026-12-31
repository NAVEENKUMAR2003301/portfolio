import { useEffect } from 'react';
import { withHttps } from '../lib/url';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="sheet-back" onClick={onClose}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label={project.title}
        onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-bold">{project.title}</h3>
          <button onClick={onClose} aria-label="Close" className="icon-btn">×</button>
        </div>
        {project.image && <img className="mt-4 w-full rounded-xl" src={project.image} alt="" />}
        <p className="muted mt-3 text-sm">{project.description}</p>
        <div className="chips mt-4">
          {project.tech?.map((t) => <span key={t}>{t}</span>)}
        </div>
        <div className="mt-5 flex gap-3">
          {project.liveUrl && <a className="btn primary" href={withHttps(project.liveUrl)} target="_blank" rel="noreferrer">Live demo</a>}
          {project.githubUrl && <a className="btn" href={withHttps(project.githubUrl)} target="_blank" rel="noreferrer">Source</a>}
        </div>
      </div>
    </div>
  );
}
