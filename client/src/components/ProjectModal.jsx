export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <h3 className="text-xl font-bold">{project.title}</h3>
          <button
            onClick={onClose}
            aria-label="Close"
            className="text-2xl leading-none"
          >
            ×
          </button>
        </div>

        <p className="mt-3 text-sm text-[var(--color-muted)]">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech?.map((t) => (
            <span
              key={t}
              className="rounded-full border border-[var(--color-border)] px-2 py-0.5 text-xs"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 flex gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-[var(--color-accent)] px-4 py-2 text-sm font-medium text-white"
            >
              Live Demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-[var(--color-border)] px-4 py-2 text-sm font-medium"
            >
              Source
            </a>
          )}
        </div>
      </div>
    </div>
  );
}