import React from "react";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { projects } from "../data/portfolioData";

function ProjectDetails() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <main className="page-shell">
        <div className="page-header">
          <span className="eyebrow">PROJECT NOT FOUND</span>
          <h1>This project is unavailable.</h1>
          <p>The project link may be incorrect or the project no longer exists.</p>
        </div>
        <Link className="secondary project-back" to="/projects">
          <ArrowLeft size={17} /> Back to projects
        </Link>
      </main>
    );
  }

  const projectNumber = String(projects.indexOf(project) + 1).padStart(2, "0");

  return (
    <main className="page-shell project-details">
      <Link className="project-back" to="/projects">
        <ArrowLeft size={17} /> All projects
      </Link>

      <div className="page-header project-detail-header">
        <span className="eyebrow">PROJECT {projectNumber}</span>
        <h1>{project.title}</h1>
        <span className="stack">{project.stack}</span>
        <p>{project.description}</p>
      </div>

      <div className="project-detail-grid">
        <section className="feature-block project-overview">
          <span className="eyebrow">OVERVIEW</span>
          <h2>About the project</h2>
          <p>{project.overview}</p>
        </section>

        <section className="feature-block project-highlights">
          <span className="eyebrow">SCOPE</span>
          <h2>Key features</h2>
          <ul>
            {project.highlights.map((highlight) => (
              <li key={highlight}>
                <Check size={17} />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <Link className="project-next-link" to="/projects">
        <span>Explore more projects</span>
        <ArrowUpRight size={17} />
      </Link>
    </main>
  );
}

export default ProjectDetails;
