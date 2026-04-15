"use client";

import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { socialLinks } from "@/data/portfolio";

export default function SocialSidebar() {
  return (
    <div className="social-sidebar">
      <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <FiGithub size={18} />
      </a>
      <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
        <FiLinkedin size={18} />
      </a>
      <a href={`mailto:${socialLinks.email}`} aria-label="Email">
        <FiMail size={18} />
      </a>
    </div>
  );
}
