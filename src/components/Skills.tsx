import { skillGroups } from "../data/portfolioData";
import "../styles/Skills.css";

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <div className="section-head">
          <span className="section-tag">GET /skills</span>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-card reveal" key={group.title}>
              <h3>{group.title}</h3>
              <div className="skill-tags">
                {group.tags.map((tag) => (
                  <span className="skill-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
