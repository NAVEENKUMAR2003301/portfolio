import { useAge } from '../../hooks/useAge';
import { useExperience } from '../../hooks/useExperience';

export default function StatsCard({ profile }) {
  const age = useAge(profile?.dob);
  const exp = useExperience(profile?.careerStartDate);

  const items = [
    { label: 'Age', value: age ? `${age.years}y ${age.months}m` : '—' },
    { label: 'Experience', value: exp ? `${exp.years}y ${exp.months}m` : '—' },
    { label: 'Graduated', value: '2024' },
    { label: 'Projects', value: '5+' },
  ];

  return (
    <section className="bento-card col-span-2 p-5 md:col-span-2 lg:col-span-2">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-muted)]">
        Quick Stats
      </h2>
      <ul className="mt-4 grid grid-cols-2 gap-4">
        {items.map((it) => (
          <li key={it.label}>
            <p className="text-xl font-bold md:text-2xl">{it.value}</p>
            <p className="text-xs text-[var(--color-muted)]">{it.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}