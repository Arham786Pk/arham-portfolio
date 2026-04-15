"use client";

import { useState, useEffect } from "react";
import { HiBars3, HiXMark } from "react-icons/hi2";
import { navLinks } from "@/data/portfolio";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <a href="#" className="nav-logo">HMA</a>

      <div className="nav-links">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>{link.label}</a>
        ))}
      </div>

      <a href="#contact" className="nav-cta">Contact</a>

      <button className="nav-mobile-btn" onClick={() => setMobileOpen(!mobileOpen)}>
        {mobileOpen ? <HiXMark size={24} /> : <HiBars3 size={24} />}
      </button>

      <div className={`nav-mobile-menu ${mobileOpen ? "open" : ""}`}>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
