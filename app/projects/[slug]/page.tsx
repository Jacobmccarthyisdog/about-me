import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/lib/projects";
import { NoiseToActionCaseStudy } from "./noise-to-action-case-study";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug
  }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {
      title: "Project not found | Jacob, Technically"
    };
  }

  return {
    title: `${project.title} | Jacob, Technically`,
    description: project.summary
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  if (project.slug === "noise-to-action") {
    return <NoiseToActionCaseStudy project={project} />;
  }

  return (
    <main>
      <nav className="back-nav" aria-label="Project navigation">
        <Link href="/">Back to projects</Link>
      </nav>

      <article className="project-detail">
        <header className="detail-hero">
          <p className="kicker">{project.status}</p>
          <h1>{project.title}</h1>
          <p className="lede">{project.description}</p>
          <div className="hero-meta detail-meta">
            <span>{project.year}</span>
            {project.tags.slice(0, 3).map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          {project.liveUrl ? (
            <a className="primary-link" href={project.liveUrl} target="_blank" rel="noreferrer">
              Open live project
            </a>
          ) : (
            <span className="muted-link">Live link coming soon</span>
          )}
        </header>

        <section className="detail-grid" aria-label={`${project.title} details`}>
          <div className="detail-panel">
            <p className="section-label">Challenge</p>
            <p>{project.challenge}</p>
          </div>
          <div className="detail-panel">
            <p className="section-label">Approach</p>
            <p>{project.approach}</p>
          </div>
        </section>

        <section className="next-steps" aria-labelledby="next-steps-title">
          <p className="section-label">Next</p>
          <h2 id="next-steps-title">What I would improve or add</h2>
          <div className="insight-list">
            {project.nextSteps.map((step) => (
              <div className="insight-row" key={step}>
                <span aria-hidden="true" />
                <p>{step}</p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
