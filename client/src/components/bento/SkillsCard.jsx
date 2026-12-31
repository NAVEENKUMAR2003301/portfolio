const GROUPS = [
  { title: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind'] },
  { title: 'Backend', items: ['Node.js', 'Express', 'MongoDB', 'REST API'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'Postman', 'Vercel', 'Netlify'] },
];

export default function SkillsCard() {
  return (
    <section className="bento-card col-span-2 p-5 md:col-span-2 lg:col-span-3">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-muted)]">
        Skills
      </h2>
      <div className="mt-3 space-y-3">
        {GROUPS.map((g) => (
          <div key={g.title}>
            <p className="text-xs font-semibold text-[var(--color-accent)]">{g.title}</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {g.items.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-[var(--color-border)] px-2.5 py-0.5 text-xs"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}