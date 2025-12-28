"use client";

import { Github, Linkedin, Mail, Instagram } from "lucide-react";

export default function LeftSocials() {
  return (
    <div
      style={{
        position: "fixed",
        left: "40px",
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 40,
        display: "flex",
        flexDirection: "column",
        gap: "14px",
      }}
    >
      {/* GitHub */}
      <a
        className="social-btn"
        href="https://github.com/Saniyashaikh02"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Github size={18} />
      </a>

      {/* LinkedIn */}
      <a
        className="social-btn"
        href="https://www.linkedin.com/in/saniyatech1108"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Linkedin size={18} />
      </a>

      {/* Email */}
      <a
        className="social-btn"
        href="mailto:shsikhsaniya1021@gmail.com"
      >
        <Mail size={18} />
      </a>

      {/* Instagram */}
      <a
        className="social-btn"
        href="https://www.instagram.com/saniya_sha02"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Instagram size={18} />
      </a>
    </div>
  );
}
