import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import BentoGrid from '../components/bento/BentoGrid';
import ProfilePhotoCard from '../components/bento/ProfilePhotoCard';
import HeroCard from '../components/bento/HeroCard';
import StatsCard from '../components/bento/StatsCard';
import WeatherCard from '../components/bento/WeatherCard';
import AboutCard from '../components/bento/AboutCard';
import SkillsCard from '../components/bento/SkillsCard';
import ProjectsCard from '../components/bento/ProjectsCard';
import ExperienceCard from '../components/bento/ExperienceCard';
import ContactCard from '../components/bento/ContactCard';
import ThemeToggle from '../components/ThemeToggle';
import ProjectModal from '../components/ProjectModal';

export default function Home() {
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const [p, pr] = await Promise.all([
          api.getProfile(),
          api.getProjects(),
        ]);
        if (cancelled) return;
        setProfile(p);
        setProjects(pr);
      } catch (e) {
        if (!cancelled) setError(e.message);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="min-h-screen pb-16">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 pt-5 md:px-6">
        <span className="text-sm font-semibold tracking-tight">NV · Portfolio</span>
        <ThemeToggle />
      </div>

      {error && (
        <p className="mx-auto mt-6 max-w-6xl px-4 text-sm text-red-500">
          Could not load data: {error}
        </p>
      )}

      <BentoGrid>
        <ProfilePhotoCard profile={profile} />
        <HeroCard profile={profile} />
        <StatsCard profile={profile} />
        <WeatherCard />
        <AboutCard profile={profile} />
        <SkillsCard />
        <ProjectsCard projects={projects} onOpen={setSelected} />
        <ExperienceCard profile={profile} />
        <ContactCard profile={profile} />
      </BentoGrid>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </main>
  );
}