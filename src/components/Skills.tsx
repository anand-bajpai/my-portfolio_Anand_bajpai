import { skillGroups } from "../data/portfolioData";

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <h2>Technical skills</h2>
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
