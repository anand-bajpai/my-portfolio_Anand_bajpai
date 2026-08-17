import { profile, stats } from "../data/portfolioData";
import "../styles/About.css";

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="section-head">
          <span className="section-tag">GET /about</span>
        </div>
        <div className="about-grid">
          <div className="reveal">
            <p>{profile.summary}</p>
            <p>{profile.summary2}</p>
            <p>{profile.summary3}</p>
          </div>
          <div className="stat-block reveal">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <div className="num">{s.num}</div>
                <div className="label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
