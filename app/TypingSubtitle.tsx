"use client";

import { useEffect, useState } from "react";

const words = ["Problem Solver", "React Engineer", "Frontend Developer"];

export default function TypingSubtitle() {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index];
    const speed = deleting ? 60 : 120;

    const timer = setTimeout(() => {
      setText((prev) =>
        deleting
          ? current.slice(0, prev.length - 1)
          : current.slice(0, prev.length + 1)
      );

      if (!deleting && text === current) {
        setTimeout(() => setDeleting(true), 1000);
      }

      if (deleting && text === "") {
        setDeleting(false);
        setIndex((prev) => (prev + 1) % words.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [text, deleting, index]);

  return (
    <p className="mt-3 text-lg font-semibold text-teal-300 h-6">
      {text}
      <span className="ml-1 animate-pulse">|</span>
    </p>
  );
}
