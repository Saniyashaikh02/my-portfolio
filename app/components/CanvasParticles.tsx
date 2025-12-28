"use client";

import { useEffect, useRef } from "react";

type Star = {
  angle: number;
  radius: number;
  speed: number;
  size: number;
  alpha: number;
};

export default function CanvasParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const cx = () => w / 2;
    const cy = () => h / 2;

    const stars: Star[] = Array.from({ length: 1200 }, () => ({
      angle: Math.random() * Math.PI * 2,
      radius: Math.random() * Math.min(w, h),
      speed: Math.random() * 0.002 + 0.0008,
      size: Math.random() * 1.2 + 0.4,
      alpha: Math.random() * 0.6 + 0.4,
    }));

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    const animate = () => {
      ctx.clearRect(0, 0, w, h);

      stars.forEach((s) => {
        s.angle += s.speed;
        const x = cx() + Math.cos(s.angle) * s.radius;
        const y = cy() + Math.sin(s.angle) * s.radius;

        ctx.beginPath();
        ctx.arc(x, y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,255,255,${s.alpha})`;
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    animate();
    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
