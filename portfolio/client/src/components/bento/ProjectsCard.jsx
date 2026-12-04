const CARD_COLORS = [
  'from-violet-500/15 to-cyan-500/15 border-violet-500/30',
  'from-amber-500/15 to-pink-500/15 border-amber-500/30',
  'from-emerald-500/15 to-sky-500/15 border-emerald-500/30',
  'from-rose-500/15 to-indigo-500/15 border-rose-500/30',
];

export default function ProjectsCard({ projects = [], onOpen }) {
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  const show = featured.length ? featured : projects.slice(0, 3);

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
        {show.map((p, i) => (
          <button
            key={p._id}
            onClick={() => onOpen(p)}
            className={`group relative w-full overflow-hidden rounded-xl border bg-gradient-to-br p-3 text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${
              CARD_COLORS[i % CARD_COLORS.length]
            }`}
          >
            {/* Shine sweep that runs across on hover */}
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

            <div className="relative flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{p.title}</p>
                <p className="mt-0.5 line-clamp-2 text-xs text-[var(--color-muted)]">
                  {p.description}
                </p>
              </div>
              <span className="shrink-0 text-lg opacity-0 transition-opacity group-hover:opacity-100">
                ↗
              </span>
            </div>
          </button>
        ))}

        {show.length === 0 && (
          <p className="text-sm text-[var(--color-muted)]">No projects yet.</p>
        )}
      </div>
    </section>
  );
}