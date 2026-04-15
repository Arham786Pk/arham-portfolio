"use client";

import { useState, useEffect } from "react";
import Marquee from "react-fast-marquee";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return Math.min(prev + Math.random() * 12 + 4, 100);
      });
    }, 180);
    return () => clearInterval(interval);
  }, []);

  const handleEnter = () => {
    setExiting(true);
    setTimeout(onComplete, 1000);
  };

  return (
    <div className={`loading-overlay ${exiting ? "exit" : ""}`}>
      <div className="marquee-row">
        <Marquee speed={40} gradient={false}>
          <span className="marquee-text">
            AI ENGINEER &bull; AGENTIC AI &bull; AUTOMATION SPECIALIST &bull; RAG SYSTEMS &bull; MULTI-AGENT WORKFLOWS &bull;&nbsp;
          </span>
        </Marquee>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "24px" }}>
        <div className="loading-name">Hafiz Arham Portfolio</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
        <div className="loading-bar-track">
          <div className="loading-bar-fill" style={{ width: `${Math.min(progress, 100)}%` }} />
        </div>
        <span style={{ color: "var(--text-muted)", fontSize: "12px", fontFamily: "var(--font-jetbrains), monospace" }}>
          {Math.min(Math.round(progress), 100)}%
        </span>
      </div>

      {progress >= 100 && (
        <button className="loading-enter-btn" onClick={handleEnter}>
          Welcome
        </button>
      )}

      <div className="marquee-row">
        <Marquee speed={30} direction="right" gradient={false}>
          <span className="marquee-text">
            WHATSAPP AI AGENTS &bull; CALLING AGENTS &bull; LANGCHAIN &bull; CREWAI &bull; GPT &bull; BUSINESS AUTOMATION &bull;&nbsp;
          </span>
        </Marquee>
      </div>
    </div>
  );
}
