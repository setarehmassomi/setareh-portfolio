export default function Nav() {
  return (
    <nav className="nav">
      <a href="#top" className="logo">✦ SM</a>
      <div>
        {["About", "Skills", "Projects", "Contact"].map((s) => (
          <a key={s} href={`#${s.toLowerCase()}`}>{s}</a>
        ))}
      </div>
    </nav>
  );
}
