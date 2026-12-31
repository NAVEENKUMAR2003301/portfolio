import { useExperience } from '../../hooks/useExperience';

export default function ExperienceCard({ profile }) {
  const exp = useExperience(profile?.careerStartDate);
  return (
    <section className="bento-card col-span-2 p-5 md:col-span-2 lg:col-span-3">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-muted)]">
        Experience
      </h2>
      <p className="mt-2 text-lg font-bold">
        {exp ? `${exp.years} yrs ${exp.months} mos` : '—'} in software development
      </p>
      <ul className="mt-3 space-y-1.5 text-sm text-[var(--color-muted)]">
        <li>• Senior Associate Software Engineer – Stackly</li>
        <li>• Frontend development & React applications</li>
        <li>• Technical training & mentoring</li>
      </ul>
    </section>
  );
}