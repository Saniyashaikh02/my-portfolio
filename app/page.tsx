"use client";

import { useTypewriter, Cursor } from "react-simple-typewriter";
import AboutSection from "./components/AboutSection";
import EducationSection from "./components/EducationSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import BlogsSection from "./components/BlogsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";







import LeftSocials from "./components/LeftSocials";

export default function Home() {
  const [text] = useTypewriter({
    words: ["Tech Enthusiast", "Web Developer", "Problem Solver","Cloud Computing"],
    loop: true,
    delaySpeed: 2000,
    typeSpeed: 80,
    deleteSpeed: 40,
  });

  return (
    <main style={{ width: "100%" }}>

      {/* ================= HOME / HERO ================= */}
      <section
        id="home"
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {/* LEFT SOCIAL ICONS */}
        <LeftSocials />

        {/* HERO CONTENT */}
        <div style={{ textAlign: "center" }}>
          {/* HELLO I'M */}
          <p
            style={{
              fontSize: "12px",
              letterSpacing: "0.35em",
              color: "#9ffcff",
              opacity: 0.85,
              marginBottom: "6px",
              textShadow: "0 0 10px rgba(159,252,255,0.35)",
            }}
          >
            HELLO, I&apos;M
          </p>

          {/* NAME */}
          <h1
            style={{
              fontSize: "clamp(3rem, 7vw, 6rem)",
              fontWeight: 800,
              background:
                "linear-gradient(90deg,#67e8f9,#2dd4bf,#34d399)",
              WebkitBackgroundClip: "text",
              color: "transparent",
              filter: "drop-shadow(0 0 40px rgba(45,212,191,0.4))",
              margin: 0,
            }}
          >
            Saniya Shaikh
          </h1>

          {/* TYPING */}
          <p
            style={{
              marginTop: "16px",
              fontSize: "18px",
              fontWeight: 500,
              letterSpacing: "0.04em",
              color: "#5eead4",
              textShadow: "0 0 14px rgba(94,234,212,0.6)",
            }}
          >
            {text}
            <Cursor cursorStyle="|" />
          </p>

          {/* BUTTON */}
          <a
            href="#about"
            style={{
              display: "inline-block",
              marginTop: "28px",
              padding: "12px 28px",
              background: "#2dd4bf",
              color: "#000",
              borderRadius: "12px",
              fontWeight: 600,
              fontSize: "14px",
              textDecoration: "none",
            }}
          >
            Scroll Down
          </a>
        </div>
      </section>

      {/* ================= ABOUT (SCROLL DOWN) ================= */}
      <AboutSection />
      <EducationSection />
      <SkillsSection />
      <ProjectsSection />
      <BlogsSection />
      <ContactSection />
      <Footer />


    </main>
  );
}
