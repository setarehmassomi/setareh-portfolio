import Reveal from "./Reveal";
import { profile } from "../data/profile";

export default function Contact() {
  const links = [["LinkedIn", profile.linkedin], ["GitHub", profile.github]].filter(([, url]) => url);
  return (
    <section id="contact" className="contact">
      <Reveal>
        <h2>Let’s connect the next dot</h2>
        <p className="intro">Open to conversations about product, AI and building useful things.</p>
        <div className="actions">
          <a className="btn primary" href={`mailto:${profile.email}`}>{profile.email}</a>
          {links.map(([name, url]) => (
            <a key={name} className="btn" href={url} target="_blank" rel="noreferrer">{name} ↗</a>
          ))}
        </div>
      </Reveal>
      <footer>© 2026 {profile.name} · Built with Next.js</footer>
    </section>
  );
}
