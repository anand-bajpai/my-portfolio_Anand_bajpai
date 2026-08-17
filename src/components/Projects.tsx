import { projects } from "../data/portfolioData";
import "../styles/Projects.css";

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <div className="section-head">
          <span className="section-tag">GET /projects</span>
        </div>
        <div className="project-list">
          {projects.map((project, i) => (
            <div className="project-card reveal" key={project.title}>
              <div className="project-index">{String(i + 1).padStart(2, "0")}</div>
              <div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-stack">
                  {project.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
                <div className="project-links">
                  {project.github ? (
                    <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
                      GitHub ↗
                    </a>
                  ) : (
                    <span className="btn btn-disabled btn-sm" title="Add repo link">
                      GitHub ↗
                    </span>
                  )}
                  {project.live ? (
                    <a href={project.live} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                      Live Demo ↗
                    </a>
                  ) : (
                    <span className="btn btn-disabled btn-sm" title="Add live link">
                      Live Demo ↗
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
