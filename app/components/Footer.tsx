export default function Footer() {
  return (
    <footer
      style={{
        background: "#020617",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        padding: "60px 24px 30px",
      }}
    >
      {/* IMPORTANT: left padding added here */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          paddingLeft: "80px", // 👈 PUSH FOOTER RIGHT (AVOIDS SOCIAL ICONS)
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr 1fr",
          gap: "40px",
        }}
      >
        {/* BRAND */}
        <div>
          <h3 style={{ color: "#2dd4bf", fontSize: "20px" }}>
            Saniya Shaikh
          </h3>
          <p style={{ color: "#9ca3af", marginTop: "10px" }}>
            Frontend Developer crafting modern and interactive web experiences.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 style={{ fontSize: "16px", marginBottom: "14px" }}>
            Quick Links
          </h4>
          <ul style={{ listStyle: "none", padding: 0, lineHeight: "2" }}>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#education">Education</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#blogs">Blogs</a></li>
          </ul>
        </div>

        {/* CONNECT */}
        <div>
          <h4 style={{ fontSize: "16px", marginBottom: "14px" }}>
            Connect
          </h4>
          <p style={{ color: "#9ca3af" }}>
            📧 shaikhsaniya1021@gmail.com
          </p>
          <p style={{ color: "#9ca3af" }}>
            📞 +91 XXXXXXXX
          </p>
        </div>
      </div>

      {/* BOTTOM LINE */}
      <div
        style={{
          marginTop: "40px",
          textAlign: "center",
          color: "#9ca3af",
          fontSize: "14px",
          paddingLeft: "80px", // 👈 MATCH LEFT SHIFT
        }}
      >
        © 2025 Saniya Shaikh. All rights reserved. <br />
        Built with 💙 using Next.js & Tailwind CSS
      </div>
    </footer>
  );
}
