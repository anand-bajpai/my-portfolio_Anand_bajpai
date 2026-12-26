import { experience } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <h2>Experience</h2>
        <div className="timeline">
          {experience.map((exp) => (
            <div className="exp-item reveal" key={exp.title + exp.org}>
              <div className="exp-header">
                <h3>{exp.title}</h3>
                <span className="exp-date">{exp.date}</span>
              </div>
              <div className="exp-org">{exp.org}</div>
              <ul>
                {exp.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
