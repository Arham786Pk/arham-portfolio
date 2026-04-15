"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section-container">
        <SectionHeading label="Introduction" title="About Me" />

        <div className="about-grid">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="about-statement">
              I build{" "}
              <span className="about-statement-accent">AI systems</span>
              <br />
              that automate
              <br />
              real businesses.
            </h3>
            <div className="about-divider" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="about-text">
              I&apos;m <strong>Hafiz Arham</strong> — an AI Engineer and Agentic AI Developer
              based in Lahore, Pakistan. I specialize in building production-grade AI systems
              that go beyond chatbots — from autonomous WhatsApp concierges and AI calling
              agents to RAG pipelines and multi-agent orchestration.
            </p>
            <p className="about-text">
              My work bridges cutting-edge AI research and practical business automation.
              I build agents that handle booking flows, customer service, document Q&A,
              and complex business workflows — using LangChain, CrewAI, GPT, n8n,
              Twilio, and ElevenLabs.
            </p>
            <p className="about-text">
              Currently completing my B.S. in Computer Science at Superior University
              with a <strong style={{ color: "var(--accent)" }}>3.7/4.0 CGPA</strong>,
              I&apos;m pushing the boundaries of what autonomous AI agents can
              accomplish in real-world applications.
            </p>

            <div className="about-stats">
              {[
                { value: "50+", label: "Repos" },
                { value: "3.7", label: "CGPA" },
                { value: "5+", label: "Certifications" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="about-stat-value">{stat.value}</div>
                  <div className="about-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
