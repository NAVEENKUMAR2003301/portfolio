// Shown instantly. Data from your server replaces it when it arrives.
export const PROFILE = {
  name: 'Naveenkumar V',
  role: 'Full-Stack Developer | Software Engineer',
  tagline: 'Building digital experiences. Solving real-world problems.',
  careerStartDate: '2024-10-14',
  location: 'Tamil Nadu, India',
  email: 'livnaveen@gmail.com',
  bio: 'Passionate Software Developer with 2+ years of experience in web technologies and technical education. BE ECE 2024 graduate.',
  socials: {
    github: 'https://github.com/NAVEENKUMAR2003301',
    linkedin: 'https://www.linkedin.com/in/naveenkumar-v-a78244240',
  },
};

export const WHATSAPP = '916383366774';
export const RESUME_URL = ''; // put resume.pdf in /public, then set '/resume.pdf'
export const AVAILABLE = false; // true shows "Available for freelance work"

// Screenshot: save it in /public/projects and set image, e.g. '/projects/navmusic.webp'
export const PROJECTS = [
  { _id: 'navmusic', title: 'NavMusic', image: '', liveUrl: 'https://navmusicplay.netlify.app',
    tech: ['React.js', 'Vite', 'JavaScript', 'API Integration'],
    description: 'A music streaming and discovery application featuring music search, API integration, and interactive playback.' },
  { _id: 'millet', title: 'Millet – Full-Stack Web App', image: '', liveUrl: 'https://millet-project-clql.vercel.app',
    tech: ['React.js', 'Node.js', 'MongoDB'],
    description: 'Full-stack application demonstrating practical development, frontend-backend integration, and real-time functionality.' },
  { _id: 'stewdec', title: 'StewDec – Wedding Decoration', image: '', liveUrl: 'https://stewdec.netlify.app',
    tech: ['React.js', 'CSS', 'JavaScript'],
    description: 'Creative business website designed to showcase wedding decoration services and event experiences.' },
  { _id: 'consistency', title: 'Consistency – Productivity App', image: '', liveUrl: 'https://project-of-consistency.vercel.app',
    tech: ['React.js', 'JavaScript', 'Browser APIs'],
    description: 'Productivity platform combining task management, finance tracking, data import/export, and notifications.' },
];

export const SERVICES = [
  { title: 'Business websites', text: 'Fast, mobile-friendly sites that show your services and bring enquiries.' },
  { title: 'Full-stack web apps', text: 'React front end with Node.js, Express and MongoDB behind it.' },
  { title: 'API integration', text: 'Connecting your app to outside services and data.' },
];

export const SKILLS = [
  'HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind', 'Node.js', 'Express',
  'MongoDB', 'REST API', 'Git', 'GitHub', 'Postman', 'Vercel', 'Netlify',
];
