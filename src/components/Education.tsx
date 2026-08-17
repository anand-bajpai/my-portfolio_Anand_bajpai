import { education, certifications } from "../data/portfolioData";
import "../styles/Education.css";

export default function Education() {
  return (
    <section id="education">
      <div className="wrap">
        <div className="section-head">
          <span className="section-tag">GET /education</span>
        </div>
        <div className="split">
          <div className="edu-card reveal">
            <h3>{education.degree}</h3>
            <div className="edu-sub">{education.school}</div>
            <div className="edu-date">{education.date}</div>
            <div className="grade-row">
              {education.grades.map((g) => (
                <span className="grade-chip" key={g.label}>
                  {g.label} <b>{g.value}</b>
                </span>
              ))}
            </div>
          </div>
          <div className="edu-card reveal">
            <h3 style={{ marginBottom: 16 }}>Certifications</h3>
            <ul className="cert-list">
              {certifications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
