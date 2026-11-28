
import type { Achievement } from "../types/portfolio.types";

import achievement1 from "../assets/achievements/achievement1.jpg";
import achievement2 from "../assets/achievements/achievement2.jpg";
import achievement3 from "../assets/achievements/achievement3.jpg";
import achievement4 from "../assets/achievements/achievement4.jpg";

import certificate1 from "../assets/certificates/certificate1.jpg";
import certificate2 from "../assets/certificates/certificate2.jpg";
import certificate3 from "../assets/certificates/certificate3.jpg";
import certificate4 from "../assets/certificates/certificate4.jpg";
import certificate5 from "../assets/certificates/certificate5.jpg";
import certificate6 from "../assets/certificates/certificate6.png";

export const achievements: Achievement[] = [
  {
    id: 1,
    images: [achievement1, certificate1],
    title: "Nepal's Largest All Female Hackathon",
    subtitle: "1st Runner Up — CareBridge Web Application",
    date: "9th – 11th July 2025",
    tag: "1st Runner Up",
    desc: "Developed a digital care platform connecting careseekers with caretakers. Enabled booking, communication, and service management using React, Tailwind CSS, and Node.js.",
  },
  {
    id: 2,
    images: [achievement4, certificate2],
    title: "Pitch Fest",
    subtitle: "Business Pitch Competition",
    date: "30th August 2025",
    tag: "Pitching",
    desc: "Presented an innovative web solution at a national-level pitch competition. Gained insights into startup thinking, effective pitching, and technology-business intersections.",
  },
  {
    id: 3,
    images: [achievement3, certificate3],
    title: "Nepathon Vol.1",
    subtitle: "National Hackathon — Tourism Web Application",
    date: "31st Oct – 2nd Nov 2025",
    tag: "Hackathon",
    desc: "Built a tourism web app exploring Nepal's destinations using JavaScript, n8n automation, and RAG techniques for interactive, data-driven travel insights.",
  },
  {
    id: 4,
    images: [achievement2, certificate4],
    title: "Ideax MBMC",
    subtitle: "National Hackathon — Lost & Found Web Application",
    date: "19th – 21st Dec 2025",
    tag: "Innovation",
    desc: "Collaborated with a team to build a functional prototype addressing real-world challenges with modern web technologies at this national-level hackathon.",
  },
  {
    id: 5,
    images: [certificate5, certificate5],
    title: "Flutter Development Workshop",
    subtitle: "7-Day Flutter Development Workshop",
    date: "16th – 21st June 2024",
    tag: "Mobile Dev",
    desc: "Learned mobile app development, UI design, and state management. Built cross-platform Flutter applications over 7 intensive workshop days.",
  },
  {
    id: 6,
    images: [certificate6, certificate6],
    title: "Prompt Engineering Event",
    subtitle: "AI & Prompt Optimization Workshop",
    date: "20th Sep 2025",
    tag: "AI",
    desc: "Explored structuring prompts for better AI responses and discovered practical applications of generative AI in problem-solving and productivity.",
  },
  {
    id: 7,
    images: [null, null],
    title: "Code Like Her Fellowship",
    subtitle: "Python & React",
    date: "Feb 2025 - Present",
    tag: "Full Stack Journey",
    desc: "Actively learning and building full stack applications through the Code Like Her program. Working with Django for backend development and React for creating dynamic user interfaces, while developing real-world projects and strengthening core web development skills.",
  },
  {
    id: 8,
    images: [null, null],
    title: "More Coming Soon",
    subtitle: "Stay Tuned",
    date: "",
    tag: "Next",
    desc: "New achievements and projects will be added soon. Keep watching this space!",
  },
];
