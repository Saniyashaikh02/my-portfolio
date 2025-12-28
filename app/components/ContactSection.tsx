"use client";

import { useState } from "react";

export default function ContactSection() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    // fake delay to look real
    setTimeout(() => {
      alert("✅ Message sent successfully!");
      e.currentTarget.reset();
      setLoading(false);
    }, 1200);
  };

  return (
    <section id="contact" style={{ padding: "100px 20px" }}>
      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "28px", fontWeight: 700, marginBottom: "24px" }}>
          Contact Form
        </h2>

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "16px" }}
        >
          <input
            required
            placeholder="Full name"
            style={inputStyle}
          />

          <input
            required
            type="email"
            placeholder="Email address"
            style={inputStyle}
          />

          <input
            required
            placeholder="Subject"
            style={inputStyle}
          />

          <textarea
            required
            placeholder="Your Message"
            rows={4}
            style={inputStyle}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              alignSelf: "flex-end",
              padding: "10px 22px",
              borderRadius: "8px",
              background: "#22d3ee",
              color: "black",
              fontWeight: 600,
              cursor: "pointer",
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}

const inputStyle = {
  padding: "12px 16px",
  borderRadius: "8px",
  border: "1px solid #cbd5f5",
  background: "#020617",
  color: "white",
};
