import type { Project } from "../types/portfolio.types";

import ecommerce from "../assets/projects/e-commerce.png";
import movie from "../assets/projects/movie.png";
import carebridge from "../assets/projects/carebridge.png";
import reminder from "../assets/projects/reminder.png";

export const projects: Project[] = [
  {
    id: 1,
    title: "Reminder App",
    description:
      "A full-stack reminder management app to help you stay on top of what matters.",
    image: reminder,
    path: "https://reminder-ui-tau.vercel.app/",
    technologies: ["React", "Tailwind CSS", "Python", "Django REST Framework"],
  },
  {
    id: 2,
    title: "Movie App",
    description:
      "A movie app built with React and Tailwind CSS.",
    image: movie,
    path: "https://aiswarya-pokharel.github.io/MovieApp/",
    technologies: ["React", "Tailwind CSS"],
  },
  {
    id: 3,
    title: "CareBridge",
    description:
      "A caregiving platform designed to connect care seekers with caregivers.",
    image: carebridge,
    path: "",
    technologies: ["React", "Tailwind CSS", "Node.js"],
  },
  {
    id: 4,
    title: "E-commerce Website",
    description:
      "An e-commerce platform built with React and Tailwind CSS.",
    image: ecommerce,
    path: "https://aiswarya-pokharel.github.io/E-commerce-Website/",
    technologies: ["React", "CSS"],
  },
];