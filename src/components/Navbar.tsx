import "../styles/Navbar.css";

const links = [
  { path: "01", label: "about", href: "#about" },
  { path: "02", label: "skills", href: "#skills" },
  { path: "03", label: "experience", href: "#experience" },
  { path: "04", label: "projects", href: "#projects" },
  { path: "05", label: "contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-inner wrap">
        <div className="nav-logo">
          <span className="dot" />
          anand.bajpai
        </div>
        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href}>
                <span className="path">{l.path}/</span> {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
