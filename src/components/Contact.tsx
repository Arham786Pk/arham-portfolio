"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { socialLinks } from "@/data/portfolio";
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiSend } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const contactItems = [
  { icon: FiMail, label: "Email", value: socialLinks.email, href: `mailto:${socialLinks.email}` },
  { icon: FiPhone, label: "Phone", value: socialLinks.phone, href: `tel:${socialLinks.phone.replace(/\s/g, "")}` },
  { icon: FaWhatsapp, label: "WhatsApp", value: "+92 318 4858069", href: "https://wa.me/923184858069" },
  { icon: FiGithub, label: "GitHub", value: "Arham786Pk", href: socialLinks.github },
  { icon: FiLinkedin, label: "LinkedIn", value: "Hafiz Arham", href: socialLinks.linkedin },
];

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:arham786pk@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="section-container">
        <SectionHeading
          label="Get in Touch"
          title="Contact Me"
          description="Have a project in mind or want to collaborate on AI automation? Let's connect."
        />

        <div className="contact-grid">
          {/* Contact links */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            {contactItems.map((item, idx) => (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card contact-item"
              >
                <div className="contact-icon-box">
                  <item.icon size={20} />
                </div>
                <div>
                  <p className="contact-label">{item.label}</p>
                  <p className="contact-value">{item.value}</p>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <form className="glass-card contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <div className="contact-form-group">
                  <label>Name</label>
                  <input type="text" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
                <div className="contact-form-group">
                  <label>Email</label>
                  <input type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
              </div>
              <div className="contact-form-group">
                <label>Subject</label>
                <input type="text" placeholder="Project inquiry" value={subject} onChange={(e) => setSubject(e.target.value)} required />
              </div>
              <div className="contact-form-group">
                <label>Message</label>
                <textarea rows={5} placeholder="Tell me about your project..." value={message} onChange={(e) => setMessage(e.target.value)} required />
              </div>
              <button type="submit" className="contact-submit">
                <FiSend size={14} />
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
