"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Image from "next/image";
import { FiGithub, FiArrowDown } from "react-icons/fi";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

const roles = ["Agentic AI Developer", "AI Automation Engineer", "LLM Engineer"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval>>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <section className="hero">
      {/* Background circles */}
      <div className="bg-circle bg-circle-1" />
      <div className="bg-circle bg-circle-2" />

      {/* 3D Scene as background */}
      <div className="hero-3d">
        <HeroScene />
      </div>

      {/* Photo with rotating rings */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="hero-photo"
      >
        <div className="hero-photo-wrapper">
          <div className="hero-photo-glow" />
          <div className="hero-ring hero-ring-1" />
          <div className="hero-ring hero-ring-2" />
          <div className="hero-ring hero-ring-3" />
          <div className="hero-photo-frame">
            <Image
              src="/images/arham.jpeg"
              alt="Hafiz Arham"
              width={280}
              height={280}
              priority
              style={{ objectFit: "cover", width: "100%", height: "100%" }}
            />
          </div>
        </div>
      </motion.div>

      {/* Content */}
      <div className="hero-content">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="hero-greeting"
        >
          Hello! I&apos;m
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="hero-name"
        >
          HAFIZ<br />
          <span className="hero-name-accent">ARHAM</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="hero-role-wrapper"
        >
          <span className="hero-role-line" />
          <motion.span
            key={roleIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="hero-role"
          >
            {roles[roleIndex]}
          </motion.span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="hero-desc"
        >
          Building autonomous AI agents, WhatsApp bots, calling systems,
          and multi-agent workflows that automate real business operations.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="hero-buttons"
        >
          <a href="#projects" className="btn-primary">View Projects</a>
          <a href="#contact" className="btn-outline">Contact Me</a>
          <a href="https://github.com/Arham786Pk" target="_blank" rel="noopener noreferrer" className="btn-outline">
            <FiGithub size={16} />
            GitHub
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="hero-scroll"
      >
        <span className="hero-scroll-text">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <FiArrowDown style={{ color: "var(--accent)" }} size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
