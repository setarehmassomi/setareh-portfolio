"use client";
import { useState } from "react";
import Reveal from "./Reveal";
import { skills } from "../data/profile";

export default function Skills() {
  const groups = Object.keys(skills);
  const [active, setActive] = useState(groups[0]);
  return (
    <section id="skills">
      <Reveal>
        <h2>Skill constellations</h2>
        <p className="intro">Pick a constellation to light it up.</p>
        <div className="tabs">
          {groups.map((g) => (
            <button key={g} aria-pressed={g === active} onClick={() => setActive(g)}>{g}</button>
          ))}
        </div>
        <ul className="constellation" key={active}>
          {skills[active].map((s, i) => (
            <li key={s} style={{ "--i": i }}><b>✦</b> {s}</li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
