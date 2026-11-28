import {
  FaFacebook,
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa";

import type { SocialLink } from "../types/portfolio.types";

export const socialpaths: SocialLink[] = [
  {
    id: 1,
    icon: FaFacebook,
    path: "https://www.facebook.com/aishwarya.pokharel.31/",
    label: "Facebook",
    className: "text-[#1877F2] hover:bg-[#1877F2] hover:text-white",
  },
  {
    id: 2,
    icon: FaGithub,
    path: "https://github.com/Aiswarya-Pokharel",
    label: "GitHub",
    className: "text-[#333333] hover:bg-[#333333] hover:text-white",
  },
  {
    id: 3,
    icon: FaLinkedinIn,
    path: "https://www.linkedin.com/in/aiswarya-pokharel-5a5915365/",
    label: "LinkedIn",
    className: "text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white",
  },
];
