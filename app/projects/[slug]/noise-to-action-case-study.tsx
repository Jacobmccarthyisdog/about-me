"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { SiteNav } from "@/app/site-nav";

const architecture = [
  {
    key: "prompt",
    label: "Prompt runner",
    phase: "Build the experiment",
    title: "I batch-looped one prompt through two models.",
    body: "I wrote a Python script that looped the exact same constrained stock-picking prompt in batches through GPT-4o and Gemini 2.0: 10, 50, and 100 runs per model. The script collected those response sets for the ticker and weight aggregation that produced the portfolios.",
    flow: ["One fixed prompt", "Python batch loops", "Response sets"],
    note: "The prompt asked for five US-listed securities and an even split of a $1,000 budget."
  },
  {
    key: "portfolios",
    label: "Portfolio builder",
    phase: "Build the experiment",
    title: "Then I had to turn messy answers into actual portfolios.",
    body: "The responses were not the portfolios. I consolidated each model-and-sample group by ticker frequency and accumulated proposed weight, then resolved that evidence into one fixed five-holding portfolio. Six model portfolios came out of that process; two independent Python-random portfolios became controls.",
    flow: ["Raw responses", "Frequency + weight aggregation", "Six model portfolios"],
    note: "This one-time construction is separate from the live market refresh. Holdings do not rebalance as prices move."
  },
  {
    key: "prices",
    label: "Market ingestion",
    phase: "Refresh the evidence",
    title: "A scheduled Python job pulls the market into the experiment.",
    body: "The recurring pipeline requests daily closing-price histories for every holding and for SPY and DIA. It turns yfinance's different response shapes into one date-and-ticker table, coerces prices to numbers, checks required columns, and retries symbols missing from the bulk download.",
    flow: ["Yahoo Finance closes", "Normalize + validate", "Retry missing tickers"],
    note: "The job uses the latest available market close; the browser does not call Yahoo Finance."
  },
  {
    key: "math",
    label: "Calculation engine",
    phase: "Refresh the evidence",
    title: "The math is deterministic, all the way down to each holding.",
    body: "Python divides each original dollar allocation by its first valid inception close to fix the share count. It joins those shares to daily prices, values each position, sums portfolio histories, and calculates returns, rankings, benchmark comparisons, and holding-level drivers. Incomplete latest price rows are held back so they do not distort the comparison.",
    flow: ["Allocation ÷ inception close = shares", "Shares × daily close = value", "Values → returns + rankings"],
    note: "These computed figures are the source of truth. No language model performs the portfolio math."
  },
  {
    key: "insights",
    label: "Insight generator",
    phase: "Refresh the evidence",
    title: "The explanation updates when the numbers do.",
    body: "Once Python has built a structured metrics snapshot, GPT-4o mini interprets it in plain language for the dashboard. The response is normalized into a saved insight record. If the model call or API key fails, the pipeline can still provide a deterministic summary from those same metrics.",
    flow: ["Computed metrics", "GPT-4o mini commentary", "Saved insight record"],
    note: "The commentary can change with each refresh; the underlying returns do not depend on it."
  },
  {
    key: "publish",
    label: "Hosted dashboard",
    phase: "Publish the result",
    title: "Everything lands in a dashboard that keeps updating.",
    body: "A GitHub Actions job checks the US market window, runs the Python refresh on eligible two-hour intervals, and exports histories, holdings, metrics, and the latest insight into one JSON artifact. Committing that artifact can trigger a Vercel deployment. The Next.js dashboard reads the latest published snapshot and lets visitors trace a rank back to its benchmark path and individual holdings.",
    flow: ["Scheduled Python refresh", "Dashboard JSON", "Next.js on Vercel"],
    note: "Market and LLM credentials stay in the job, outside the visitor's browser."
  }
] as const;

export function NoiseToActionCaseStudy({ project }: { project: Project }) {
  const [activeStep, setActiveStep] = useState(0);
  const journeyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const steps = Array.from(journeyRef.current?.querySelectorAll<HTMLElement>(".architecture-step") ?? []);
    if (!steps.length) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      }
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });
    steps.forEach((step) => observer.observe(step));
    journeyRef.current?.classList.add("is-enhanced");

    let frame = 0;
    const updateActive = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const isMobile = window.innerWidth <= 700;
        const marker = window.innerHeight * (isMobile ? 0.62 : 0.44);
        let current = 0;
        steps.forEach((step, index) => {
          if (step.getBoundingClientRect().top <= marker) current = index;
        });
        steps.slice(0, current + 1).forEach((step) => step.classList.add("is-visible"));
        if (isMobile) {
          const stories = journeyRef.current?.querySelector<HTMLElement>(".architecture-stories");
          if (stories) {
            const bounds = stories.getBoundingClientRect();
            const progress = Math.max(0, Math.min(1, (marker - bounds.top - 38) / Math.max(1, bounds.height - 82)));
            stories.style.setProperty("--architecture-progress", String(progress));
          }
        }
        setActiveStep(current);
      });
    };
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  return (
    <main className="case-shell">
      <SiteNav />

      <article className="case-study">
        <header className="case-hero">
          <div className="case-hero-copy">
            <h1>From market data to a live dashboard.</h1>
            <p className="case-lede">
              I wanted to know what would happen if I asked AI to choose stocks again and again. Would it keep making the same choices? And how would those choices compare with random picks and the wider market? That question became a live experiment. The dashboard tracks the results as prices change and explains what is driving them.
            </p>
            <div className="case-hero-actions">
              {project.liveUrl ? <a className="button button-coral" href={project.liveUrl} target="_blank" rel="noreferrer">Open the live experiment</a> : null}
              <a className="text-link" href="#pipeline">See the pipeline</a>
            </div>
          </div>

          <figure className="case-hero-visual">
            <div className="case-window-bar" aria-hidden="true">
              <span /><span /><span />
              <em>noise → action</em>
            </div>
            <img src={project.previewImage} alt="Noise to Action dashboard home showing the experiment title, live performance chart, and portfolio ticker." />
            <figcaption>The live dashboard · results are interim through January 2027</figcaption>
          </figure>
        </header>

        <section className="case-thesis" id="story" aria-labelledby="story-title">
          <div>
            <h2 id="story-title">One answer was never enough.</h2>
            <p>
              A single model answer is a poor test. I sampled GPT-4o and Gemini 2.0 at three depths, then aggregated ticker frequency and proposed weight to make six comparable portfolios. That construction was a data engineering project on its own. Once the holdings were fixed, I built the recurring system that keeps prices, calculations, and interpretations current.
            </p>
            <div className="case-sample-strip" aria-label="Sampling depths and comparison groups">
              <div><strong>10 / 50 / 100</strong><span>responses per model</span></div>
              <div><strong>6 + 2</strong><span>model portfolios + random controls</span></div>
              <div><strong>SPY + DIA</strong><span>market benchmarks</span></div>
            </div>
          </div>
        </section>

        <section className="workflow-section" id="pipeline" aria-labelledby="workflow-title">
          <div className="case-section-heading">
            <div>
              <h2 id="workflow-title">It started with a script. Now it runs as a system.</h2>
            </div>
          </div>
          <div className="architecture-journey" ref={journeyRef}>
            <aside className="architecture-map" aria-label="System architecture as the story unfolds">
              <ol>
                {architecture.map((step, index) => (
                  <li className={index === activeStep ? "is-active" : index < activeStep ? "is-past" : ""} key={step.key} aria-current={index === activeStep ? "step" : undefined}>
                    {(index === 0 || index === 2 || index === 5) && <span className="architecture-map-phase">{step.phase}</span>}
                    <span className="architecture-map-node" aria-hidden="true" />
                    <span className="architecture-map-label">{step.label}</span>
                  </li>
                ))}
              </ol>
            </aside>
            <div className="architecture-stories">
              {architecture.map((step, index) => (
                <section className="architecture-step" id={`architecture-${step.key}`} key={step.key} aria-label={step.label}>
                  {(index === 0 || index === 2 || index === 5) && <span className="architecture-step-phase">{step.phase}</span>}
                  <h3>{step.title}</h3>
                  <p className="architecture-step-body">{step.body}</p>
                  <div className="architecture-step-flow" aria-label={`${step.label} data flow`}>
                    {step.flow.map((part) => <span key={part}>{part}</span>)}
                  </div>
                  <p className="architecture-step-note">{step.note}</p>
                </section>
              ))}
            </div>
          </div>
        </section>

        <section className="artifact-section" aria-labelledby="artifact-title">
          <div className="case-section-heading case-section-heading-solo">
            <div>
              <h2 id="artifact-title">See the result. Follow the evidence.</h2>
            </div>
          </div>
          <div className="artifact-showcase">
            <figure className="artifact-screenshot">
              <img src="/projects/noise-to-action-preview-20261204.jpg" alt="Noise to Action dashboard preview with portfolio leaderboard, selected portfolio, benchmark trend, and holdings." />
              <figcaption>Dashboard preview · the live version refreshes as the experiment runs</figcaption>
            </figure>
            <div className="artifact-notes">
              <div><h3>See the field.</h3><p>Scan all model portfolios, random controls, and benchmarks before picking a result to investigate.</p></div>
              <div><h3>Follow the evidence.</h3><p>Compare a portfolio’s path with a benchmark, then inspect the holdings behind its return.</p></div>
              <div><h3>Read the interpretation.</h3><p>The insight layer puts the latest computed movement into plain language without becoming the source of truth.</p></div>
            </div>
          </div>
        </section>

        <section className="technical-section" id="technical-depth" aria-labelledby="technical-title">
          <div className="case-section-heading case-section-heading-solo">
            <div>
              <h2 id="technical-title">What runs where.</h2>
            </div>
          </div>
          <div className="system-boundaries">
            <article>
              <h3>Python owns the data.</h3>
              <p><code>data_loader.py</code> gets and repairs close histories. <code>calculations.py</code> builds the price, return, benchmark, and holdings datasets. <code>insights.py</code> turns a computed metrics payload into commentary.</p>
            </article>
            <article>
              <h3>Actions owns the refresh.</h3>
              <p>The scheduled workflow runs the insight and export jobs during eligible market hours. It commits the updated <code>dashboard.json</code> artifact, which can trigger a fresh Vercel build.</p>
            </article>
            <article>
              <h3>The browser owns exploration.</h3>
              <p>Next.js fetches the published JSON without caching, then handles portfolio selection, benchmark switching, charts, and holdings drilldowns. It receives no market or OpenAI credentials.</p>
            </article>
          </div>
        </section>

        <section className="case-close" aria-labelledby="close-title">
          <h2 id="close-title">Live now. Still collecting evidence.</h2>
          <p>The dashboard is hosted and updating while the year-long experiment runs. The pipeline does the financial work; the LLM helps explain it. The final comparison comes in January 2027.</p>
          <div>
            {project.liveUrl ? <a className="button button-dark" href={project.liveUrl} target="_blank" rel="noreferrer">Explore the live project</a> : null}
            <Link className="text-link" href="/">See another project</Link>
          </div>
        </section>
      </article>

      <footer className="case-footer">
        <p>Interim price returns; not investment advice</p>
      </footer>
    </main>
  );
}
