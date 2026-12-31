export default function ProfilePhotoCard({ profile }) {
  const imageSrc = profile?.avatarUrl || '/profile.jpg';

  return (
    <section className="bento-card col-span-2 flex flex-col items-center justify-center gap-4 p-6 md:col-span-2 lg:col-span-2">
      {/* Ring container — fixed size, padding defines ring thickness */}
      <div className="relative h-40 w-40 shrink-0">
        {/* Rotating conic gradient (this IS the ring) */}
        <div
          className="absolute inset-0 rounded-full animate-spin-slow"
          style={{
            background:
              'conic-gradient(from 0deg, #7c3aed, #06b6d4, #f59e0b, #ec4899, #7c3aed)',
          }}
        />

        {/* Photo sits ON TOP, inset by ring thickness (4px) */}
        <img
          src={imageSrc}
          alt={profile?.name || 'Profile'}
          className="absolute inset-1 rounded-full border-2 border-[var(--color-surface)] object-cover"
          style={{ width: 'calc(100% - 8px)', height: 'calc(100% - 8px)' }}
          onError={(e) => {
            e.currentTarget.style.display = 'none';
            e.currentTarget.nextSibling.style.display = 'flex';
          }}
        />

        {/* Initials fallback (hidden by default) */}
        <div
          className="absolute inset-1 hidden items-center justify-center rounded-full border-2 border-[var(--color-surface)] bg-[var(--color-accent)] text-4xl font-bold text-white"
          style={{ display: 'none' }}
        >
          {(profile?.name || 'NV')
            .split(' ')
            .map((w) => w[0])
            .slice(0, 2)
            .join('')}
        </div>
      </div>

      <div className="text-center">
        <p className="text-lg font-bold">{profile?.name || 'Naveenkumar V'}</p>
        <p className="text-xs text-[var(--color-muted)]">
          {profile?.location || 'Tamil Nadu, India'}
        </p>
      </div>
    </section>
  );
}