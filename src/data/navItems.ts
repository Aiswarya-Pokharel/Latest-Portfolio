import {
  FaHome,
  FaUser,
  FaCode,
  FaFolder,
  FaAward,
  FaEnvelope,
} from "react-icons/fa";

import type { NavItem } from "../types/portfolio.types";

export const navItems: NavItem[] = [
  { id: 1, name: "Home", path: "#home", icon: FaHome },
  { id: 2, name: "About", path: "#about", icon: FaUser },
  { id: 3, name: "Skills", path: "#skills", icon: FaCode },
  { id: 4, name: "Projects", path: "#project", icon: FaFolder },
  { id: 5, name: "Achievements", path: "#achievements", icon: FaAward },
  { id: 6, name: "Contact", path: "#contact", icon: FaEnvelope },
];