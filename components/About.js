"use client";
import { useEffect, useState } from "react";
import Reveal, { useInView } from "./Reveal";
import { stats, journey, interests } from "../data/profile";

function Stat({ value, suffix = "", label }) {
  const [ref, seen] = useInView();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    let frame, start;
    const tick = (t) => {
      start ??= t;
      const p = Math.min((t - start) / 1400, 1);
      setN(Math.round(value * (1 - (1 - p) ** 3)));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, value]);
  return (
    <div ref={ref} className="card stat">
      <strong>{n}{suffix}</strong>
      <span>{label}</span>
    </div>
  );
}

export default function About() {
  return (
    <section id="about">
      <Reveal>
        <h2>About me</h2>
        <p className="intro">
          Product Manager with about 2.5 years at AbrNOC, growing from intern to AI Product Manager.
          I work across the whole product lifecycle, and I also design and develop internal software
          with AI-assisted development.
        </p>
        <ul className="chips">{interests.map((x) => <li key={x}>{x}</li>)}</ul>
      </Reveal>
      <div className="stats">{stats.map((s) => <Stat key={s.label} {...s} />)}</div>
      <h3>My path so far</h3>
      <ol className="timeline">
        {journey.map((j) => (
          <li key={j.title}>
            <Reveal>
              <small>{j.when}</small>
              <h4>{j.title}</h4>
              <p>{j.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
