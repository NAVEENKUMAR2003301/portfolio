export default function AboutCard({ profile }) {
  return (
    <section className="bento-card col-span-2 p-6 md:col-span-4 lg:col-span-4">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-muted)]">
        About
      </h2>
      <p className="mt-3 text-sm leading-relaxed md:text-base">
        {profile?.bio ||
          'Passionate Software Developer with 2+ years of experience in web technologies and technical education.'}
      </p>
      {profile?.location && (
        <p className="mt-3 text-xs text-[var(--color-muted)]">📍 {profile.location}</p>
      )}
    </section>
  );
}