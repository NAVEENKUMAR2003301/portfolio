import dns from 'node:dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Project from './models/Project.js';
import Profile from './models/Profile.js';

dotenv.config();

const projects = [
  {
    title: 'NavMusic',
    description:
      'A music streaming and discovery application featuring music search, API integration, and interactive playback.',
    tech: ['React.js', 'Vite', 'JavaScript', 'API Integration'],
    liveUrl: 'https://navmusicplay.netlify.app',
    featured: true,
    order: 1,
  },
  {
    title: 'Millet – Full-Stack Web App',
    description:
      'Full-stack application demonstrating practical development, frontend-backend integration, and real-time functionality.',
    tech: ['React.js', 'Node.js', 'MongoDB'],
    liveUrl: 'https://millet-project-clql.vercel.app',
    featured: true,
    order: 2,
  },
  {
    title: 'StewDec – Wedding Decoration',
    description:
      'Creative business website designed to showcase wedding decoration services and event experiences.',
    tech: ['React.js', 'CSS', 'JavaScript'],
    liveUrl: 'https://stewdec.netlify.app',
    order: 3,
  },
  {
    title: 'Consistency – Productivity App',
    description:
      'Productivity platform combining task management, finance tracking, data import/export, and notifications.',
    tech: ['React.js', 'JavaScript', 'Browser APIs'],
    liveUrl: 'https://project-of-consistency.vercel.app',
    order: 4,
  },
  {
    title: 'Personal Portfolio',
    description:
      'Personal platform to showcase professional experience, development skills, and completed projects.',
    tech: ['React.js', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://thisisnaveen11.netlify.app',
    order: 5,
  },
];

const profile = {
  name: 'Naveenkumar V',
  role: 'Full-Stack Developer | Software Engineer',
  tagline: 'Building digital experiences. Solving real-world problems.',
  dob: new Date('2003-01-30'),           // ⚠️ change to real DOB
  careerStartDate: new Date('2024-10-14'),
  location: 'Tamil Nadu, India',
  email: 'livnaveen@gmail.com',
  bio: 'Passionate Software Developer with 2+ years of experience in web technologies and technical education. BE ECE 2024 graduate.',
  socials: {
    github: 'https://github.com/NAVEENKUMAR2003301',
    linkedin: 'www.linkedin.com/in/naveenkumar-v-a78244240',
  },
};

try {
  await mongoose.connect(process.env.MONGO_URI);
  await Project.deleteMany({});
  await Project.insertMany(projects);
  await Profile.deleteMany({});
  await Profile.create(profile);
  console.log('✅ Seeded!');
  process.exit(0);
} catch (e) {
  console.error(e);
  process.exit(1);
}