"use client";
import Reveal from "./Reveal";
import { projects, profile } from "../data/profile";

// 3D tilt and spotlight follow the pointer.
function tilt(e) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget, r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--mx", `${x * 100}%`);
  el.style.setProperty("--my", `${y * 100}%`);
  el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 6}deg)`;
}
const reset = (e) => (e.currentTarget.style.transform = "");

export default function Projects() {
  const all = [
    ...projects,
    {
      title: "This Portfolio", tag: "Designed & built", source: profile.repo,
      text: "An animated, responsive site with a star-map theme, built from reusable components.",
      result: "Content managed from one data file",
      tech: ["Next.js", "React", "CSS animation"],
    },
  ];
  return (
    <section id="projects">
      <Reveal><h2>Projects</h2></Reveal>
      <div className="grid">
        {all.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 120}>
            <article className="card project" onPointerMove={tilt} onPointerLeave={reset}>
              <small>{p.tag}</small>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <p className="result">★ {p.result}</p>
              <ul className="chips">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
              <div className="links">
                {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">View ↗</a>}
                {p.source && <a href={p.source} target="_blank" rel="noreferrer">Source ↗</a>}
                {!p.demo && p.source === undefined && <span>Private code</span>}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
