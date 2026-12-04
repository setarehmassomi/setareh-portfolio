"use client";
import { useEffect, useState } from "react";
import { profile } from "../data/profile";

function Typed({ words }) {
  const [[i, n, back], set] = useState([0, 0, false]);
  const word = words[i];
  useEffect(() => {
    const full = !back && n === word.length;
    const t = setTimeout(() => {
      if (full) set([i, n, true]);
      else if (back && n === 0) set([(i + 1) % words.length, 0, false]);
      else set([i, n + (back ? -1 : 1), back]);
    }, full ? 1400 : back ? 35 : 70);
    return () => clearTimeout(t);
  }, [i, n, back, word, words.length]);
  return <span className="typed">{word.slice(0, n)}</span>;
}

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div>
        <p className="eyebrow">{profile.role} · {profile.city}</p>
        <h1><span>Setareh</span> <span>Massomi</span></h1>
        <p className="lead">ستاره means <em>star</em>. I connect the dots between users, teams and technology.</p>
        <p className="lead">I <Typed words={profile.words} /></p>
        <div className="actions">
          <a className="btn primary" href="#projects">Explore my work</a>
          <a className="btn" href="#contact">Get in touch</a>
        </div>
      </div>
      <div className="portrait">
        <div className="orbit"><i /></div>
        <div className="orbit two"><i /></div>
        <img src="/setareh.jpg" alt="Portrait of Setareh Massomi" width="720" height="900" />
      </div>
    </header>
  );
}
