"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Expertise from "@/components/Expertise";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SocialSidebar from "@/components/SocialSidebar";

const LoadingScreen = dynamic(() => import("@/components/LoadingScreen"), {
  ssr: false,
});
const CustomCursor = dynamic(() => import("@/components/CustomCursor"), {
  ssr: false,
});
const BackgroundAnimation = dynamic(() => import("@/components/BackgroundAnimation"), {
  ssr: false,
});
const TechStack = dynamic(() => import("@/components/TechStack"), {
  ssr: false,
});

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      <BackgroundAnimation />
      <CustomCursor />
      <SocialSidebar />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Expertise />
        <TechStack />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
