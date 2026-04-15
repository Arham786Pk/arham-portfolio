"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { expertiseAreas } from "@/data/portfolio";

export default function Expertise() {
  return (
    <section id="expertise" className="section section-alt">
      <div className="section-container">
        <SectionHeading
          label="What I Do"
          title="AI Expertise"
          description="Core areas where I build intelligent automation solutions."
        />

        <div className="expertise-grid">
          {expertiseAreas.map((area, idx) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-card expertise-card"
            >
              <div className="expertise-icon-box">
                <area.icon size={28} />
              </div>
              <h3 className="expertise-title">{area.title}</h3>
              <p className="expertise-desc">{area.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
