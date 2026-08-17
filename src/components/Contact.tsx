import { profile } from "../data/portfolioData";
import "../styles/Contact.css";

export default function Contact() {
  return (
    <>
      <section id="contact" className="contact-section">
        <div className="wrap">
          <span className="section-tag">POST /contact</span>
          <h2>
            Let's build something
            <br />
            <span className="accent-text">production-grade.</span>
          </h2>
          <p className="section-sub">
            Open to Software Engineer roles. Reach out directly or find me on GitHub / LinkedIn.
          </p>
          <div className="contact-links">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              {profile.email}
            </a>
            <a href={`tel:${profile.phone}`} className="btn btn-ghost">
              {profile.phone}
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
              GitHub ↗
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
              LinkedIn ↗
            </a>
          </div>
        </div>
      </section>
      <footer>
        <div className="wrap">© 2026 Anand Bajpai · Built with React, Three.js & GSAP</div>
      </footer>
    </>
  );
}
