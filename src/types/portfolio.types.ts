import type { IconType } from "react-icons";

export interface NavItem{
    id: number;
    name: string;
    path: string;
    icon: IconType;
}

export interface Skill{
    id:number;
    name: string;
    icon?: string;
    color: string;
}
export interface Project{
    id: number;
    title: string;
    description: string;
    technologies: string[];
    image: string;
    path?: string;
    github?: string;
}

export interface Achievement {
  id: number;
  images: [string | null, string | null];
  title: string;
  subtitle: string;
  date: string;
  tag: string;
  desc: string;
}

export interface SocialLink {
  id: number;
  icon: IconType;
  path: string;
  label: string;
  className: string;
}

export interface ContactDetail {
  id: number;
  name: string;
  icon: string;
  value: string;
  link: string | null;
}