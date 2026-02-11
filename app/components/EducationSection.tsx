export default function EducationSection() {
  return (
    <section
      id="education"
      style={{
        minHeight: "100vh",
        padding: "120px 24px",
        backgroundColor: "#020617",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {/* HEADING */}
        <h2
          style={{
            fontSize: "48px",
            fontWeight: 700,
            marginBottom: "60px",
          }}
        >
          Education{" "}
          <span style={{ color: "#2dd4bf" }}>Journey</span>
        </h2>

        {/* EDUCATION CARDS */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "32px",
          }}
        >
          {/* MCA */}
          <div
            style={{
              background: "rgba(0,0,0,0.6)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "20px",
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            <h3 style={{ fontSize: "22px", fontWeight: 600 }}>
              Master of Computer Applications (MCA)
            </h3>

            <p style={{ color: "#2dd4bf", fontWeight: 500 }}>
              Dnyaan prasad Global University (DPGU)
            </p>

            <p style={{ color: "#9ca3af", fontSize: "14px" }}>
              2023 – 2025 • pune, India
            </p>

            <p
              style={{
                marginTop: "10px",
                color: "#d1d5db",
                lineHeight: 1.7,
              }}
            >
              Pursuing post-graduation with a strong focus on advanced computer
              science concepts, software development, and modern web
              technologies. Actively enhancing skills in frontend development,
              problem-solving, and real-world project implementation.
            </p>
          </div>

          {/* BCA */}
          <div
            style={{
              background: "rgba(0,0,0,0.6)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "20px",
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            <h3 style={{ fontSize: "22px", fontWeight: 600 }}>
              Bachelor of Computer Applications (BCA)
            </h3>

            <p style={{ color: "#2dd4bf", fontWeight: 500 }}>
              Dr.D.Y.Patil Arts, Commerce, Science College, Pimpri
            </p>

            <p style={{ color: "#9ca3af", fontSize: "14px" }}>
              2023 – 2025 • Pune, India
            </p>

            <p
              style={{
                marginTop: "10px",
                color: "#d1d5db",
                lineHeight: 1.7,
              }}
            >
              Completed graduation with a solid foundation in programming,
              database management, web development, and computer fundamentals.
              Developed strong interest in frontend technologies and user-focused
              web interfaces through academic and self-learning projects.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
