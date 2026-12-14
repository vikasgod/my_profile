import React from "react";
import { ArrowUpRight, Rocket } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../data/portfolioData";

function ProjectList() {
  return (
    <main className="page-shell">
      <div className="page-header">
        <span className="eyebrow">SELECTED WORK</span>
        <h1>Projects built to solve real problems.</h1>
        <p>
          Explore a selection of web applications, e-commerce platforms,
          dashboards and digital experiences I have worked on.
        </p>
      </div>

      <div className="projects-grid project-list-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.slug}>
            <span className="project-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="project-icon">
              <Rocket size={21} />
            </div>
            <h2>{project.title}</h2>
            <span className="stack">{project.stack}</span>
            <p>{project.description}</p>
            <Link className="project-link" to={`/projects/${project.slug}`}>
              View details <ArrowUpRight size={17} />
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}

export default ProjectList;
