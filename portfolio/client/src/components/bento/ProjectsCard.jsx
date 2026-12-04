export default function ProjectsCard({ projects = [], onOpen }) {
  const featured = projects.filter((p) => p.featured).slice(0, 2);
  const show = featured.length ? featured : projects.slice(0, 2);

  return (
    <section className="bento-card col-span-2 flex flex-col p-5 md:col-span-4 lg:col-span-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-muted)]">
          Featured Projects
        </h2>
        <a
          href="#projects"
          className="text-xs font-medium text-[var(--color-accent)] hover:underline"
        >
          View all →
        </a>
      </div>

      <div className="mt-3 space-y-3">
        {show.map((p) => (
          <button
            key={p._id}
            onClick={() => onOpen(p)}
            className="w-full rounded-xl border border-[var(--color-border)] p-3 text-left transition-colors hover:border-[var(--color-accent)]"
          >
            <p className="text-sm font-semibold">{p.title}</p>
            <p className="mt-0.5 line-clamp-2 text-xs text-[var(--color-muted)]">
              {p.description}
            </p>
          </button>
        ))}
        {show.length === 0 && (
          <p className="text-sm text-[var(--color-muted)]">No projects yet.</p>
        )}
      </div>
    </section>
  );
}