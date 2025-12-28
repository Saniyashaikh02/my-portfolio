import Image from "next/image";

const skills = [
  { name: "HTML", icon: "/skills/html.png" },
  { name: "CSS", icon: "/skills/css.png" },
  { name: "JavaScript", icon: "/skills/js.png" },
  { name: "TypeScript", icon: "/skills/ts.png" },
  { name: "React", icon: "/skills/react.png" },
  { name: "Next.js", icon: "/skills/next.png" },
  { name: "Tailwind", icon: "/skills/tailwind.png" },
  { name: "Firebase", icon: "/skills/firebase.png" },
  { name: "MySQL", icon: "/skills/mysql.png" },
  { name: "Java", icon: "/skills/java.png" },
  { name: "Git", icon: "/skills/git.png" },
  { name: "GitHub", icon: "/skills/github.png" },
  { name: "Python", icon: "/skills/python.png" },
];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      style={{
        minHeight: "100vh",
        padding: "120px 24px",
        backgroundColor: "#020617",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* HEADING */}
        <h2
          style={{
            fontSize: "56px",
            fontWeight: 800,
            textAlign: "center",
            marginBottom: "12px",
          }}
        >
          Technical{" "}
          <span style={{ color: "#2dd4bf" }}>Skills</span>
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#9ca3af",
            marginBottom: "70px",
          }}
        >
          Skills I have learned.
        </p>

        {/* GRID */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))",
            gap: "28px",
            justifyItems: "center",
          }}
        >
          {skills.map((skill) => (
            <div
              key={skill.name}
              style={{
                width: "110px",
                height: "110px",
                borderRadius: "20px",
                background: "rgba(255,255,255,0.04)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.3s ease",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow =
                  "0 10px 30px rgba(45,212,191,0.25)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <Image
                src={skill.icon}
                alt={skill.name}
                width={48}
                height={48}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
