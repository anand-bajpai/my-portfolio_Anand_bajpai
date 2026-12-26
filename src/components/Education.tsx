import { education, certifications } from "../data/portfolioData";

export default function Education() {
  return <section id="education" className="wrap">
    <h2>Education</h2>
    <div className="edu reveal">
      <h3>{education.degree}</h3>
      <p>{education.school} · {education.date}</p>
      <details><summary>Certifications ({certifications.length})</summary>
        <ul>{certifications.map(c => <li key={c}>{c}</li>)}</ul>
      </details>
    </div>
  </section>;
}
