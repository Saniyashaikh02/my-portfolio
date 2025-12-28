"use client";

import { useState, useEffect } from "react";
import { FileText, Menu, X } from "lucide-react";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Blogs", href: "#blogs" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  // Hide / show navbar on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY && window.scrollY > 80) {
        setShow(false);
      } else {
        setShow(true);
      }
      setLastScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <>
      {/* DESKTOP NAVBAR */}
      <nav
        style={{
          position: "fixed",
          top: show ? "24px" : "-120px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 50,
          transition: "top 0.4s ease",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            width: "860px",
            padding: "14px 40px",
            borderRadius: "18px",
            background: "rgba(0,0,0,0.7)",
            backdropFilter: "blur(12px)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
          }}
          className="desktop-nav"
        >
          {/* NAME */}
          <div style={{ flex: 1, color: "#5eead4", fontWeight: 600 }}>
            Saniya Shaikh
          </div>

          {/* LINKS */}
          <div style={{ display: "flex", gap: "22px", flex: 2 }}>
            {links.map((link) => (
              <div key={link.name} style={{ position: "relative" }}>
                <a
                  href={link.href}
                  onClick={() => setActive(link.name)}
                  style={{
                    color: active === link.name ? "#5eead4" : "#d1d5db",
                    fontSize: "14px",
                    textDecoration: "none",
                  }}
                >
                  {link.name}
                </a>
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    bottom: "-6px",
                    height: "2px",
                    width: active === link.name ? "100%" : "0%",
                    background: "#5eead4",
                    transition: "width 0.3s ease",
                  }}
                />
              </div>
            ))}
          </div>

          {/* RESUME */}
          <div style={{ flex: 1, textAlign: "right" }}>
            <a
              href="/resume/Saniya_Shaikh_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 22px",
                borderRadius: "12px",
                background: "#2dd4bf",
                color: "#020617",
                fontWeight: 600,
                textDecoration: "none",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              <FileText size={16} /> Resume
            </a>
          </div>
        </div>
      </nav>

      {/* MOBILE NAVBAR */}
      <div
        style={{
          position: "fixed",
          top: "16px",
          right: "16px",
          zIndex: 60,
        }}
        className="mobile-nav"
      >
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: "#020617",
            border: "1px solid rgba(255,255,255,0.2)",
            borderRadius: "10px",
            padding: "8px",
            color: "white",
          }}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        {menuOpen && (
          <div
            style={{
              marginTop: "10px",
              background: "rgba(0,0,0,0.9)",
              borderRadius: "14px",
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              minWidth: "200px",
            }}
          >
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => {
                  setActive(link.name);
                  setMenuOpen(false);
                }}
                style={{
                  color: "#d1d5db",
                  textDecoration: "none",
                  fontSize: "14px",
                }}
              >
                {link.name}
              </a>
            ))}

            <a
              href="/resume/Saniya_Shaikh_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                marginTop: "8px",
                padding: "8px",
                borderRadius: "10px",
                background: "#2dd4bf",
                color: "#020617",
                textAlign: "center",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              View Resume
            </a>
          </div>
        )}
      </div>

      {/* RESPONSIVE CSS */}
      <style jsx>{`
        @media (max-width: 900px) {
          .desktop-nav {
            display: none;
          }
        }
        @media (min-width: 901px) {
          .mobile-nav {
            display: none;
          }
        }
      `}</style>
    </>
  );
}
