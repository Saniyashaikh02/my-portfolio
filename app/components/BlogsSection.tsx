"use client";

export default function BlogsSection() {
  return (
    <section
      id="blogs"
      style={{
        minHeight: "70vh",
        padding: "120px 24px",
        background: "#020617",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          paddingLeft: "80px", // social icons gap
          textAlign: "center",
          width: "100%",
        }}
      >
        {/* HEADING */}
        <h2
          style={{
            fontSize: "clamp(2.5rem,5vw,3.5rem)",
            fontWeight: 800,
            marginBottom: "12px",
          }}
        >
          Blogs{" "}
          <span style={{ color: "#2dd4bf" }}>Section</span>
        </h2>

        <p
          style={{
            color: "#9ca3af",
            marginBottom: "60px",
          }}
        >
          Thoughts & learnings will be shared here
        </p>

        {/* COMING SOON CARD */}
        <div
          style={{
            maxWidth: "520px",
            margin: "0 auto",
            padding: "60px 40px",
            borderRadius: "24px",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow: "0 0 40px rgba(45,212,191,0.15)",
          }}
        >
          <h3
            style={{
              fontSize: "28px",
              fontWeight: 700,
              marginBottom: "14px",
              background:
                "linear-gradient(90deg,#67e8f9,#2dd4bf,#34d399)",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            Coming Soon 🚀
          </h3>

          <p
            style={{
              color: "#9ca3af",
              fontSize: "15px",
              lineHeight: 1.7,
            }}
          >
            I&apos;m currently working on writing insightful blogs about
            web development, AI, and my learning journey.
            <br />
            Stay tuned!
          </p>
        </div>
      </div>
    </section>
  );
}
