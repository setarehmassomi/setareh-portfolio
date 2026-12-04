"use client";
import { useEffect, useRef } from "react";

// Drifting stars; nearby ones, and ones near the pointer, join into constellations.
export default function Starfield() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current, ctx = canvas.getContext("2d");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stars = [], frame, mouse = { x: -999, y: -999 };
    const draw = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      stars.forEach((s, i) => {
        if (!still) {
          s.x = (s.x + s.vx + innerWidth) % innerWidth;
          s.y = (s.y + s.vy + innerHeight) % innerHeight;
        }
        ctx.fillStyle = "rgba(220,232,255,.8)";
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
        for (const t of [...stars.slice(i + 1), mouse]) {
          const d = Math.hypot(s.x - t.x, s.y - t.y), max = t === mouse ? 180 : 90;
          if (d < max) {
            ctx.strokeStyle = `rgba(140,175,255,${(1 - d / max) * 0.35})`;
            ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(t.x, t.y); ctx.stroke();
          }
        }
      });
      if (!still) frame = requestAnimationFrame(draw);
    };
    const resize = () => {
      cancelAnimationFrame(frame);
      const dpr = devicePixelRatio || 1;
      canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: Math.min(130, Math.round((innerWidth * innerHeight) / 11000)) }, () => ({
        x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: Math.random() * 1.4 + 0.4,
        vx: (Math.random() - 0.5) * 0.18, vy: (Math.random() - 0.5) * 0.18,
      }));
      draw();
    };
    const move = (e) => (mouse = { x: e.clientX, y: e.clientY });
    resize();
    addEventListener("resize", resize);
    addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
    };
  }, []);
  return <canvas ref={ref} className="sky" aria-hidden="true" />;
}
