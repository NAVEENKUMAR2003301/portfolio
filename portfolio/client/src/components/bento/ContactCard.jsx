export default function ContactCard({ profile }) {
  const email = profile?.email;
  const github = profile?.socials?.github;
  const linkedin = profile?.socials?.linkedin;
  const whatsapp = "916383366774"; // country code + number, no + or spaces

  return (
    <section className="bento-card col-span-2 flex flex-col justify-between p-5 lg:col-span-2">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-muted)]">
        Contact
      </h2>
      <div className="mt-3 space-y-2 text-sm">
        {email && (
          <a href={`mailto:${email}`} className="block text-[var(--color-accent)] hover:underline">
            ✉️ {email}
          </a>
        )}
        {whatsapp && (
          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="block hover:underline"
          >
            💬 WhatsApp
          </a>
        )}
        {github && (
          <a href={github} target="_blank" rel="noreferrer" className="block hover:underline">
            🐙 GitHub
          </a>
        )}
        {linkedin && (
          <a href={linkedin} target="_blank" rel="noreferrer" className="block hover:underline">
            💼 LinkedIn
          </a>
        )}
      </div>
    </section>
  );
}