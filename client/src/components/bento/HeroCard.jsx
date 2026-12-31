export default function HeroCard({ profile }) {
  return (
    <section className="bento-card col-span-2 flex flex-col justify-between p-6 md:col-span-4 lg:col-span-4">
      <div>
        <p className="text-sm font-medium text-[var(--color-accent)]">Hello, I'm</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-5xl">
          {profile?.name || 'Naveenkumar V'}
        </h1>
        <p className="mt-2 text-base text-[var(--color-muted)] md:text-lg">
          {profile?.role || 'Full-Stack Developer | Software Engineer'}
        </p>
      </div>
      <p className="mt-4 text-sm text-[var(--color-muted)] md:text-base">
        {profile?.tagline || 'Building digital experiences. Solving real-world problems.'}
      </p>
    </section>
  );
}