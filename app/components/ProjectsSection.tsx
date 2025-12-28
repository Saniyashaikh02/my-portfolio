"use client";

import Image from "next/image";

const projects = [
  {
    title: "Portfolio Website",
    desc: "Personal portfolio showcasing skills, projects, and smooth UI animations.",
    image: "/projects/portfolio.png",
    tech: ["Next.js", "TypeScript", "Tailwind"],
  },
  {
    title: "Doctor Appointment Booking System",
    desc: "Web app for booking doctor appointments and managing schedules.",
    image: "/projects/doctor.png",
    tech: ["React", "Node.js", "MongoDB"],
  },
  {
    title: "AI-powered Assistant for Farmers",
    desc: "AI assistant providing crop advice, weather updates, and insights.",
    image: "/projects/farmer-ai.png",
    tech: ["Python", "ML", "APIs"],
  },
  {
    title: "Face Recognition Attendance System",
    desc: "ML-based attendance system using real-time face recognition.",
    image: "/projects/face.png",
    tech: ["Python", "OpenCV", "ML"],
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      style={{
        minHeight: "100vh",
        padding: "120px 24px",
        background: "#020617",
      }}
    >
      {/* FIXED LEFT GAP FOR SOCIAL ICONS */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          paddingLeft: "80px",
        }}
      >
        {/* HEADING */}
        <h2
          style={{
            fontSize: "clamp(2.5rem,5vw,3.5rem)",
            fontWeight: 800,
            marginBottom: "12px",
            color: "white",
          }}
        >
          My <span style={{ color: "#2dd4bf" }}>Projects</span>
        </h2>

        <p
          style={{
            color: "#9ca3af",
            marginBottom: "48px",
            maxWidth: "520px",
          }}
        >
          A selection of projects that showcase my skills, creativity, and
          problem-solving abilities.
        </p>

        {/* PROJECT GRID */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            gap: "28px",
          }}
        >
          {projects.map((p, i) => (
            <div
              key={i}
              style={{
                position: "relative",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "20px",
                overflow: "hidden",
                cursor: "pointer",
                transition: "all 0.35s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow =
                  "0 0 30px rgba(45,212,191,0.35)";
                e.currentTarget.style.borderColor = "#2dd4bf";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.borderColor =
                  "rgba(255,255,255,0.1)";
              }}
              onClick={(e) => {
                e.currentTarget.animate(
                  [
                    { boxShadow: "0 0 0 rgba(45,212,191,0)" },
                    { boxShadow: "0 0 40px rgba(45,212,191,0.9)" },
                    { boxShadow: "0 0 0 rgba(45,212,191,0)" },
                  ],
                  { duration: 600 }
                );
              }}
            >
              {/* IMAGE */}
              <div style={{ height: "180px", position: "relative" }}>
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>

              {/* CONTENT */}
              <div style={{ padding: "22px" }}>
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: 700,
                    marginBottom: "8px",
                    color: "white",
                  }}
                >
                  {p.title}
                </h3>

                <p
                  style={{
                    fontSize: "14px",
                    color: "#9ca3af",
                    marginBottom: "14px",
                    lineHeight: 1.6,
                  }}
                >
                  {p.desc}
                </p>

                {/* TECH STACK */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                  }}
                >
                  {p.tech.map((t, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontSize: "12px",
                        padding: "6px 10px",
                        borderRadius: "999px",
                        background: "rgba(45,212,191,0.15)",
                        color: "#5eead4",
                        fontWeight: 500,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
