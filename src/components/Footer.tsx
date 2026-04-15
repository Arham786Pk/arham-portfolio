"use client";

import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { socialLinks, navLinks } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="section-container">
        <div className="footer-grid">
          <div>
            <a href="#" className="nav-logo">HMA</a>
            <p className="footer-tagline">
              AI Engineer specializing in Agentic AI, Automation, and LLM-powered systems.
            </p>
          </div>

          <div>
            <p className="footer-heading">Quick Links</p>
            <div className="footer-links">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href}>{link.label}</a>
              ))}
            </div>
          </div>

          <div>
            <p className="footer-heading">Connect</p>
            <div className="footer-social-icons">
              <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="footer-social-icon">
                <FiGithub size={16} />
              </a>
              <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="footer-social-icon">
                <FiLinkedin size={16} />
              </a>
              <a href={`mailto:${socialLinks.email}`} className="footer-social-icon">
                <FiMail size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Hafiz Arham. All rights reserved.</p>
          <p>Designed & Built by Hafiz Arham</p>
        </div>
      </div>
    </footer>
  );
}
