import { useCallback, useEffect, useState } from 'react';
import { api } from '../lib/api';
import { PROFILE, PROJECTS, SERVICES, SKILLS, WHATSAPP, RESUME_URL, AVAILABLE } from '../data/site';
import { withHttps } from '../lib/url';
import { useExperience } from '../hooks/useExperience';
import { useMotion } from '../hooks/useMotion';
import ThemeToggle from '../components/ThemeToggle';
import ProjectModal from '../components/ProjectModal';

// Last server data, so returning visitors see your latest changes at once
const saved = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; }
};
const keep = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage full or blocked */ }
};

export default function Home() {
  const [profile, setProfile] = useState(() => saved('nv-profile', PROFILE));
  const [projects, setProjects] = useState(() => saved('nv-projects', PROJECTS));
  const [selected, setSelected] = useState(null);
  const close = useCallback(() => setSelected(null), []);

  useEffect(() => {
    let cancelled = false;
    // If the server is slow or down, the built-in data stays on screen.
    api.getProfile()
      .then((p) => {
        if (cancelled) return;
        const next = { ...PROFILE, ...p };
        setProfile(next);
        keep('nv-profile', next);
      })
      .catch(() => {});
    api.getProjects()
      .then((list) => {
        if (cancelled || !Array.isArray(list)) return;
        // Keep a local screenshot when the server project has none
        const next = list.map((p) => ({
          ...p,
          image: p.image || PROJECTS.find((x) => x.title === p.title)?.image || '',
        }));
        setProjects(next);
        keep('nv-projects', next);
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  useMotion(projects);

  const exp = useExperience(profile.careerStartDate);
  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hi Naveen, I saw your portfolio and want to talk about a project.')}`;
  const github = withHttps(profile.socials?.github);
  const linkedin = withHttps(profile.socials?.linkedin);

  return (
    <>
      <div className="bg" aria-hidden="true"><i /><i /><i /></div>
      <div className="progress" aria-hidden="true" />
      <div className="glow" aria-hidden="true" />
      <header className="wrap flex items-center justify-between py-4">
        <span className="text-sm font-semibold">NV · Portfolio</span>
        <ThemeToggle />
      </header>

      <main className="wrap">
        <section className="hero">
          <div className="avatar">
            <img src={profile.avatarUrl || '/profile.jpg'} alt={profile.name} width="400" height="400" fetchPriority="high" />
            <span className="float f1">React</span>
            <span className="float f2">Node.js</span>
            <span className="float f3">MongoDB</span>
          </div>
          <div>
            {AVAILABLE && <p className="badge">Available for freelance work</p>}
            <p className="hello">Hi, I’m {profile.name}</p>
            <h1>I build websites &amp; web apps that <em>stand out</em></h1>
            <p className="role">{profile.role}</p>
            <p className="muted mt-2">{profile.tagline}</p>
            <div className="actions">
              <a className="btn primary" href="#work">View my work</a>
              <a className="btn" href={wa} target="_blank" rel="noreferrer">Start a project</a>
              {RESUME_URL && <a className="btn" href={RESUME_URL} download>Resume</a>}
            </div>
          </div>
        </section>

        <ul className="stats reveal">
          <li><b>{exp ? `${exp.years}y ${exp.months}m` : '2+ yrs'}</b><span>Experience</span></li>
          <li><b>{projects.length}</b><span>Live projects</span></li>
          <li><b>2024</b><span>BE ECE graduate</span></li>
        </ul>

        <div className="marquee" aria-hidden="true">
          <div>{[...SKILLS, ...SKILLS].map((s, i) => <span key={i}>✦ {s}</span>)}</div>
        </div>

        <section id="work">
          <h2>Projects</h2>
          <div className="grid-2">
            {projects.map((p, i) => (
              <div className="reveal" key={p._id}>
                <button className="card tilt project" onClick={() => setSelected(p)}>
                  <div className="bar"><i /><i /><i />{p.featured && <b>★ Featured</b>}</div>
                  <div className={`shot s${i % 4}`}>
                    {p.image
                      ? <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" decoding="async" />
                      : <span>{p.title.split(' ')[0]}</span>}
                  </div>
                  <div className="p-4">
                    <h3>{p.title}</h3>
                    <p className="muted mt-1 line-clamp-2 text-sm">{p.description}</p>
                    <span className="more">View details →</span>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2>What I can build for you</h2>
          <div className="grid-3">
            {SERVICES.map((s, i) => (
              <div className="reveal" key={s.title}>
                <div className="card tilt h-full p-5">
                  <span className="num">0{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p className="muted mt-1 text-sm">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2>How we work together</h2>
          <ol className="steps">
            {[
              ['Talk', 'You tell me your idea and what you need.'],
              ['Plan', 'We agree on pages, features, time and price.'],
              ['Build', 'I develop it and you check the progress.'],
              ['Launch', 'Your site goes live.'],
            ].map(([title, text]) => (
              <li className="reveal" key={title}><h3>{title}</h3><p className="muted text-sm">{text}</p></li>
            ))}
          </ol>
        </section>

        <section className="reveal">
          <h2>Skills</h2>
          <div className="chips">{SKILLS.map((s) => <span key={s}>{s}</span>)}</div>
        </section>

        <section className="reveal">
          <h2>Experience</h2>
          <div className="card p-5">
            <h3>Senior Associate Software Engineer – Stackly</h3>
            <ul className="muted mt-2 list-disc pl-5 text-sm">
              <li>Frontend development and React applications</li>
              <li>Technical training and mentoring</li>
            </ul>
          </div>
        </section>

        <section className="reveal">
          <h2>About</h2>
          <p className="leading-relaxed">{profile.bio}</p>
          <p className="muted mt-2 text-sm">📍 {profile.location}</p>
        </section>

        <section className="reveal">
          <div className="card contact">
            <h2>Have a project in mind?</h2>
            <p className="muted">Send me a message and tell me what you need.</p>
            <div className="actions">
              <a className="btn primary" href={wa} target="_blank" rel="noreferrer">WhatsApp</a>
              <a className="btn" href={`mailto:${profile.email}`}>Email</a>
              {linkedin && <a className="btn" href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
              {github && <a className="btn" href={github} target="_blank" rel="noreferrer">GitHub</a>}
            </div>
          </div>
        </section>
      </main>

      <nav className="dock" aria-label="Quick contact">
        <a href="#work">Work</a>
        <a href={`mailto:${profile.email}`}>Email</a>
        <a className="primary" href={wa} target="_blank" rel="noreferrer">WhatsApp</a>
      </nav>

      <ProjectModal project={selected} onClose={close} />
    </>
  );
}
