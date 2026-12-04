import type { CSSProperties } from "react";
import Link from "next/link";
import { projects } from "@/lib/projects";

export default function Home() {
  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="kicker">Jacob, Technically</p>
          <h1 id="hero-title">Projects, prototypes, and practical experiments.</h1>
          <p className="lede">
            A clean home for the apps, dashboards, automations, and technology experiments I am
            building while learning what is useful enough to keep.
          </p>
        </div>
      </section>

      <section className="intro-block" aria-label="About">
        <details className="about-disclosure">
          <summary>
            <span className="section-label">About me</span>
            <span className="disclosure-icon" aria-hidden="true">⌄</span>
          </summary>
          <div className="about-disclosure-content about-bio">
            <p>
              I have always wanted to understand how things work. Before data and
              AI, a big part of my life was spent competing as a pro snowboarder.
              That experience taught me to get comfortable in uncertain situations,
              stay agile, and keep learning when the path forward was not obvious.
            </p>
            <p>
              After snowboarding, my education at the Leeds School of Business in
              Colorado introduced me to business analytics and information
              management. That is where I fell in love with applying logic to
              complex problems, especially taking messy data, finding structure
              within it, and turning it into something useful for someone else. It
              set the foundation for how I still approach problems today.
            </p>
            <p>
              A Columbia course on AI in Business and Finance later opened an even
              bigger playground: LLMs, agents, connected workflows, vector
              databases, graphs, and systems that can work together instead of
              living in isolation. I learn best by building, so this site is where
              that learning becomes tangible.
            </p>
          </div>
        </details>
        <details className="about-disclosure">
          <summary>
            <span className="section-label">About this page</span>
            <span className="disclosure-icon" aria-hidden="true">⌄</span>
          </summary>
          <div className="about-disclosure-content">
            <h2>Technology experiments with a practical center.</h2>
            <p>
              I wanted to build a space for my personal projects and learning experiments to live: some polished, some still
              forming, all housed in one location. The goal is simple: make the work easy
              to browse, easy to understand, and easy to revisit.
            </p>
          </div>
        </details>
      </section>

      <section className="projects-section" aria-labelledby="projects-title">
        <details className="about-disclosure projects-disclosure" open>
          <summary>
            <span className="section-label" id="projects-title">Projects</span>
            <span className="disclosure-icon" aria-hidden="true">⌄</span>
          </summary>
          <div className="projects-disclosure-content">
            <div className="project-grid">
              {projects.map((project) => (
                <Link
                  className={`project-card${project.previewImage ? " project-card--preview" : ""}`}
                  href={`/projects/${project.slug}`}
                  key={project.slug}
                  style={
                    project.previewImage
                      ? ({ "--preview-image": `url(${project.previewImage})` } as CSSProperties)
                      : undefined
                  }
                >
                  {project.previewImage ? (
                    <div className="project-card-preview" aria-hidden="true">
                      <img src={project.previewImage} alt="" />
                    </div>
                  ) : null}
                  <div className="project-card-content">
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                    <div className="project-card-footer">
                      <div className="tag-row" aria-label={`${project.title} tags`}>
                        {project.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      <span className="card-action">View details</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </details>
      </section>

      <footer>
        <p>These are personal projects—built to put what I’m learning into practice.</p>
      </footer>
    </main>
  );
}
