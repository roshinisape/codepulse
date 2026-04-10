// src/services/api.js

const DUMMY_PROJECTS = [
  {
    id: 1,
    title: "Neon Task Manager",
    description: "A beautiful, futuristic task management app that keeps you productive and stylish.",
    techStack: ["React", "CSS Modules", "Zustand"]
  },
  {
    id: 2,
    title: "Crypto Pulse Dashboard",
    description: "Real-time cryptocurrency statistics with stunning gradients and live socket streams.",
    techStack: ["Next.js", "Chart.js", "Tailwind"]
  },
  {
    id: 3,
    title: "Synthwave Audio Player",
    description: "Web audio API based music player sporting an 80s outrun aesthetic.",
    techStack: ["JavaScript", "HTML5 Audio", "CSS Animations"]
  },
  {
    id: 4,
    title: "Quantum Code Editor",
    description: "A lightweight web-based code editor with built-in dark mode and syntax highlighting.",
    techStack: ["React", "Monaco Editor", "Vite"]
  }
];

export const fetchProjects = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(DUMMY_PROJECTS);
    }, 1500); // Simulate network latency
  });
};
