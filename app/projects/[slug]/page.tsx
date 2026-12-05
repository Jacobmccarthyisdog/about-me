import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/lib/projects";
import { NoiseToActionCaseStudy } from "./noise-to-action-case-study";
import { SiteNav } from "@/app/site-nav";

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
      title: "Project not found | Jacob McCarthy"
    };
  }

  return {
    title: `${project.title} | Jacob McCarthy`,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` }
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

  if (project.slug === "worth-the-drive") {
    return <main className="project-shell"><SiteNav /><article className="project-story"><header className="project-hero"><div className="project-hero-copy"><p className="project-strip-meta">In progress · Colorado snow decision tool</p><h1>Where should I ride tomorrow?</h1><p className="project-lede">{project.description}</p><div className="project-hero-actions"><a className="button button-coral" href={project.liveUrl} target="_blank" rel="noreferrer">Open the mountain briefing</a><a className="text-link" href="https://github.com/Jacobmccarthyisdog/worth-the-drive" target="_blank" rel="noreferrer">Explore the code</a></div></div><div className="project-hero-visual" style={{padding:"3rem",background:"#102638",color:"#f6f9f8",transform:"none"}}><p style={{color:"#f46b39",fontWeight:700,letterSpacing:".1em"}}>WORTH THE DRIVE?</p><h2 style={{color:"#f6f9f8",fontSize:"clamp(2rem,4vw,3.7rem)"}}>A better call before the alarm.</h2><p style={{color:"#b4d8e4"}}>Ikon · Epic · Denver at 6:00 AM</p></div></header><section className="project-context" id="project-story"><div className="project-context-heading"><h2>The useful data does not arrive together.</h2></div><div className="project-context-body"><p>{project.challenge}</p><p>{project.approach}</p></div></section><section className="project-flow"><div className="project-flow-heading"><h2>From mountain data to a decision.</h2></div><div className="project-flow-map"><div className="flow-sources"><div className="flow-node"><h3>Forecasts</h3><p>NWS hourly and grid data · live</p></div><div className="flow-node flow-node-planned"><h3>Resort + snowpack</h3><p>Source adapters · in progress</p></div></div><div className="flow-merge" aria-hidden="true"><span /></div><div className="flow-node flow-transform"><h3>Define and score</h3><p>Fixed metrics, freshness, and eligibility gates</p></div><div className="flow-arrow" aria-hidden="true" /><div className="flow-node flow-output"><h3>Briefing</h3><p>Explainable pass pages and mountain evidence</p></div></div></section><section className="project-next"><div><h2>What comes next.</h2></div><ul>{project.nextSteps.map(step=><li key={step}>{step}</li>)}</ul></section><footer className="project-ending"><h2>Follow the build.</h2><div><a className="button button-coral" href={project.liveUrl} target="_blank" rel="noreferrer">Explore the live app</a><Link className="text-link" href="/#projects">See another project</Link></div></footer></article></main>;
  }

  return (
    <main className="project-shell">
      <SiteNav />
      <article className="project-story">
        <header className="project-hero">
          <div className="project-hero-copy">
            <h1>Raw statements. One dashboard.</h1>
            <p className="project-lede">{project.description}</p>
            <div className="project-hero-actions">
              <a className="button button-coral" href="#project-story">Explore the project</a>
              {project.liveUrl ? <a className="text-link" href={project.liveUrl} target="_blank" rel="noreferrer">Open live dashboard</a> : null}
            </div>
          </div>
          {project.previewImage ? <figure className="project-hero-visual">
            <img src={project.previewImage} alt="Personal finance dashboard preview showing a net worth trend, monthly values, and account activity." />
            <figcaption>Dashboard preview · sample data</figcaption>
          </figure> : null}
        </header>

        <section className="project-context" id="project-story" aria-label="Project story">
          <div className="project-context-heading">
            <h2>The useful data is scattered.</h2>
          </div>
          <div className="project-context-body">
            <p>{project.challenge}</p>
            <p>{project.approach}</p>
          </div>
        </section>

        <section className="project-flow" aria-labelledby="flow-title">
          <div className="project-flow-heading">
            <h2 id="flow-title">Two paths. One data model.</h2>
          </div>
          <div className="project-flow-map" aria-label="Statement imports feed the dashboard today; account API connections are a planned second path into the same data model">
            <div className="flow-sources">
              <div className="flow-node"><h3>Statements</h3><p>PDF, CSV, XLSX · working import path</p></div>
              <div className="flow-node flow-node-planned"><h3>Account APIs</h3><p>Planned direct connection path</p></div>
            </div>
            <div className="flow-merge" aria-hidden="true"><span /></div>
            <div className="flow-node flow-transform"><h3>Parse. Check. Combine.</h3><p>Normalize transactions into one data model</p></div>
            <div className="flow-arrow" aria-hidden="true" />
            <div className="flow-node flow-output"><h3>Dashboard</h3><p>Net worth, cash flow, spending, transfers, investments</p></div>
          </div>
        </section>

        <section className="project-technical" aria-labelledby="project-technical-title">
          <h2 id="project-technical-title">What happens between upload and chart.</h2>
          <div className="project-technical-list">
            <article>
              <h3>Find the right parser.</h3>
              <p>The importer tracks source files by hash. For text-based PDFs, <code>pypdf</code> extracts the text and statement signatures select a source-specific parser. CSV and Excel exports use their own row readers.</p>
            </article>
            <article>
              <h3>Make the records comparable.</h3>
              <p>Parsing produces a shared transaction shape. Dates, amounts, account types, directions, and categories are normalized; quality rules flag invalid or missing months and separate balances from cash-flow activity. Planned API connections would map into these same fields.</p>
            </article>
            <article>
              <h3>Calculate, then publish.</h3>
              <p>Pandas builds the cash-flow, spending, investment, and net-worth views. A build script exports the computed data as JSON, which the hosted dashboard reads to render its charts and tables.</p>
            </article>
          </div>
        </section>

        <section className="project-next" aria-labelledby="next-steps-title">
          <div>
            <h2 id="next-steps-title">What I would improve next.</h2>
          </div>
          <ul>
            {project.nextSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </section>
        <footer className="project-ending">
          <h2>Explore the live dashboard.</h2>
          <div>
            {project.liveUrl ? <a className="button button-coral" href={project.liveUrl} target="_blank" rel="noreferrer">Explore the live project</a> : null}
            <Link className="text-link" href="/#projects">See another project</Link>
          </div>
        </footer>
      </article>
    </main>
  );
}
