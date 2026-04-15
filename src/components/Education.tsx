"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { certifications } from "@/data/portfolio";
import { HiCheckBadge } from "react-icons/hi2";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="section-container">
        <SectionHeading label="Background" title="Education & Certifications" />

        <div className="edu-grid">
          {/* Education card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="glass-card edu-main-card">
              <div style={{ display: "flex", alignItems: "flex-start", gap: "20px" }}>
                <div style={{ marginTop: "4px" }}>
                  <div className="edu-dot" />
                </div>
                <div>
                  <p className="edu-years">2022 — 2026</p>
                  <h3 className="edu-degree">B.S. Computer Science</h3>
                  <p className="edu-school">Superior University, Lahore</p>
                  <div className="edu-cgpa">CGPA: 3.7 / 4.0</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Certifications grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="cert-grid">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="glass-card cert-card"
                >
                  <div className="cert-icon-box">
                    <HiCheckBadge size={20} />
                  </div>
                  <div>
                    <p className="cert-title">{cert.title}</p>
                    <p className="cert-issuer">{cert.issuer}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
