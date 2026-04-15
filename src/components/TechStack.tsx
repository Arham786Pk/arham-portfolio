"use client";

import { motion } from "framer-motion";

const TECHS = [
  { name: "Python", color: "#5eead4" },
  { name: "LangChain", color: "#8b5cf6" },
  { name: "CrewAI", color: "#22d3ee" },
  { name: "GPT", color: "#5eead4" },
  { name: "RAG", color: "#10b981" },
  { name: "FAISS", color: "#3b82f6" },
  { name: "n8n", color: "#8b5cf6" },
  { name: "Twilio", color: "#5eead4" },
  { name: "ElevenLabs", color: "#22d3ee" },
  { name: "Whisper", color: "#10b981" },
  { name: "React", color: "#3b82f6" },
  { name: "Next.js", color: "#5eead4" },
  { name: "TypeScript", color: "#8b5cf6" },
  { name: "TensorFlow", color: "#22d3ee" },
  { name: "PyTorch", color: "#10b981" },
  { name: "NLP", color: "#3b82f6" },
  { name: "LangGraph", color: "#5eead4" },
  { name: "Pinecone", color: "#8b5cf6" },
  { name: "ChromaDB", color: "#22d3ee" },
  { name: "AutoGen", color: "#10b981" },
  { name: "Streamlit", color: "#3b82f6" },
  { name: "FastAPI", color: "#5eead4" },
  { name: "Mistral", color: "#8b5cf6" },
  { name: "Claude", color: "#22d3ee" },
  { name: "Vercel", color: "#10b981" },
];

export default function TechStack() {
  return (
    <section style={{ padding: "100px 60px", position: "relative" }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        style={{ textAlign: "center", marginBottom: "60px" }}
      >
        <p className="section-label">Technologies</p>
        <h2 className="section-title" style={{ textAlign: "center" }}>My Techstack</h2>
      </motion.div>

      <div style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "16px",
        maxWidth: "1000px",
        margin: "0 auto",
      }}>
        {TECHS.map((tech, idx) => (
          <motion.div
            key={tech.name}
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.03 }}
            whileHover={{ scale: 1.15, y: -5 }}
            style={{
              padding: "14px 28px",
              borderRadius: "50px",
              background: `${tech.color}15`,
              border: `1px solid ${tech.color}30`,
              color: tech.color,
              fontSize: "15px",
              fontWeight: 600,
              cursor: "default",
              transition: "all 0.3s ease",
              boxShadow: `0 0 0px ${tech.color}00`,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = `0 0 20px ${tech.color}40`;
              e.currentTarget.style.borderColor = `${tech.color}80`;
              e.currentTarget.style.background = `${tech.color}25`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = `0 0 0px ${tech.color}00`;
              e.currentTarget.style.borderColor = `${tech.color}30`;
              e.currentTarget.style.background = `${tech.color}15`;
            }}
          >
            {tech.name}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
