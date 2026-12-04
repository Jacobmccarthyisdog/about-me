"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

type StageKey = "acquire" | "clean" | "analyze" | "communicate";

const stages: Array<{
  key: StageKey;
  number: string;
  verb: string;
  title: string;
  body: string;
  evidence: string;
  signal: string;
}> = [
  {
    key: "acquire",
    number: "01",
    verb: "Acquire",
    title: "Build the portfolio set.",
    body:
      "I gave the same constrained prompt to GPT-4o and Gemini 2.0 at three sampling depths: 10, 50, and 100 responses. This tested stability versus drift. Every response selected exactly five stocks and split $1,000 evenly across them. At each depth, I consolidated the responses using both ticker frequency and accumulated portfolio weight, then formed one final $1,000 portfolio. I also generated two independent random-control portfolios in Python.",
    evidence: "Confirmed by the fixed prompt, model versions, aggregation method, and Python control design.",
    signal: "Responses → 6 model portfolios + 2 controls"
  },
  {
    key: "clean",
    number: "02",
    verb: "Clean",
    title: "Turn the portfolio set into a dependable dataset.",
    body:
      "The backend validates ticker symbols and allocations, standardizes every portfolio into one schema, and converts the fixed dollar amounts into fractional shares using the February 5 closing price. It then ingests daily Yahoo Finance closes, checks the expected columns, and repairs missing histories so every portfolio can flow through the same downstream calculations.",
    evidence: "Verified in config.py, data_loader.py, and the documented configuration-to-ingestion architecture.",
    signal: "Portfolio definitions → analysis-ready data"
  },
  {
    key: "analyze",
    number: "03",
    verb: "Analyze",
    title: "Compute the facts, then explain them.",
    body:
      "Deterministic Python logic calculates daily holding values, portfolio returns, rankings, benchmark comparisons, and the drivers behind each result. Only after those metrics exist does GPT-4o mini receive the structured output and turn it into plain-language commentary; the model does not calculate or alter the underlying figures.",
    evidence: "Verified in calculations.py, insights.py, the scheduled insight job, and the exported dashboard data.",
    signal: "Deterministic metrics → LLM explanation"
  },
  {
    key: "communicate",
    number: "04",
    verb: "Communicate",
    title: "Turn the analysis into a dashboard people can explore.",
    body:
      "I designed the dashboard to present the full experiment progressively: scan the current leaderboard, compare all portfolios in the heatmap, select one to follow its path against a benchmark, and inspect the five holdings driving its result. The interface keeps the headline answer and the underlying evidence connected.",
    evidence: "Verified in the live dashboard source, exported data contract, and stored project preview.",
    signal: "Rank → compare → select → inspect"
  }
];

const previewRows = [
  { ticker: "DOC", initial: "$492.08", current: "$654.63", change: "33.03%", tone: "positive" },
  { ticker: "PANW", initial: "$206.08", current: "$446.43", change: "116.63%", tone: "positive" },
  { ticker: "ADM", initial: "$246.84", current: "$329.42", change: "33.46%", tone: "positive" },
  { ticker: "SMCI", initial: "$45.01", current: "$44.59", change: "−0.94%", tone: "negative" },
  { ticker: "NRG", initial: "$9.99", current: "$9.68", change: "−3.09%", tone: "negative" }
];

export function NoiseToActionCaseStudy({ project }: { project: Project }) {
  const [activeStage, setActiveStage] = useState<StageKey>("acquire");
  const stage = stages.find((item) => item.key === activeStage) ?? stages[0];

  return (
    <main className="case-shell">
      <nav className="case-nav" aria-label="Project navigation">
        <Link className="case-brand" href="/">
          <span aria-hidden="true">JT</span>
          <span>Jacob, Technically</span>
        </Link>
        <div className="case-nav-actions">
          <Link href="/">All projects</Link>
          {project.liveUrl ? (
            <a className="button button-dark button-small" href={project.liveUrl} target="_blank" rel="noreferrer">
              Open live project <span aria-hidden="true">↗</span>
            </a>
          ) : null}
        </div>
      </nav>

      <article className="case-study">
        <header className="case-hero">
          <div className="case-hero-copy">
            <div className="case-kicker-row">
              <p className="kicker">Live experiment · Feb 2026 to Jan 2027</p>
            </div>
            <h1>Can an LLM beat the market?</h1>
            <p className="case-lede">
              I turned that question into a year-long controlled experiment: sample GPT-4o and Gemini 2.0 hundreds of times, build fixed portfolios from their recurring choices, and track them against passive and random baselines.
            </p>
            <div className="case-hero-actions">
              <a className="button button-coral" href="#story">Follow the story <span aria-hidden="true">↓</span></a>
              <a className="text-link" href="#technical-depth">Skip to technical depth</a>
            </div>
          </div>

          <figure className="case-hero-visual">
            <div className="case-window-bar" aria-hidden="true">
              <span /><span /><span />
              <em>noise → action</em>
            </div>
            <img src={project.previewImage} alt="Noise to Action dashboard showing a portfolio leaderboard, selected portfolio metrics, benchmark trend, and ticker-level returns." />
            <figcaption>Interim dashboard snapshot · the experiment remains active through January 2027</figcaption>
          </figure>
        </header>

        <section className="case-thesis" id="story" aria-labelledby="story-title">
          <p className="section-label">The idea</p>
          <div>
            <h2 id="story-title">Treat the model as a mirror, not an oracle.</h2>
            <p>
              Language models are trained on patterns found across news coverage, articles, company descriptions, public posts, and other market commentary. Any one response can be noisy, so I repeated the same constrained prompt 10, 50, and 100 times to test whether the selected tickers and weights stabilized or meaningfully drifted as the sample grew. I then turned each sampling depth into a fixed portfolio and tracked it against the market and random selections.
            </p>
          </div>
        </section>

        <section className="workflow-section" aria-labelledby="workflow-title">
          <div className="case-section-heading">
            <div>
              <p className="section-label" id="workflow-title">The data journey</p>
            </div>
            <p className="section-intro">Choose a stage to follow the work from model sampling and data cleaning through market analysis and public communication.</p>
          </div>

          <div className="workflow-tabs" role="tablist" aria-label="Data workflow stages">
            {stages.map((item) => (
              <button
                className={item.key === activeStage ? "workflow-tab is-active" : "workflow-tab"}
                key={item.key}
                onClick={() => setActiveStage(item.key)}
                role="tab"
                aria-selected={item.key === activeStage}
                aria-controls="workflow-panel"
                id={`workflow-tab-${item.key}`}
                type="button"
              >
                <span>{item.number}</span>
                {item.verb}
              </button>
            ))}
          </div>

          <div className="workflow-panel" id="workflow-panel" role="tabpanel" aria-labelledby={`workflow-tab-${stage.key}`}>
            <div className="workflow-panel-copy">
              <p className="workflow-verb">{stage.verb}</p>
              <h3>{stage.title}</h3>
              <p>{stage.body}</p>
            </div>
            <div className="workflow-proof">
              <p className="micro-label">What supports this</p>
              <p>{stage.evidence}</p>
              <span>{stage.signal}</span>
            </div>
          </div>
          <p className="evidence-note"><strong>Evidence boundary:</strong> construction details come from the study design and my methodology notes; the market-data and analytics workflow is verified in source. Results shown during 2026 are interim, not a final verdict.</p>
        </section>

        <section className="artifact-section" aria-labelledby="artifact-title">
          <div className="case-section-heading">
            <div>
              <p className="section-label">The live readout</p>
              <h2 id="artifact-title">See who is ahead. Then ask why.</h2>
            </div>
            <p className="section-intro">Interim rankings are orientation, not conclusion. Every result opens into its benchmark path and holding-level drivers.</p>
          </div>

          <div className="artifact-grid">
            <div className="artifact-frame">
              <div className="artifact-frame-copy">
                <span>01 · Orient</span>
                <h3>Find the current leader.</h3>
                <p>Start with all ten portfolios on equal footing and make their relative price returns visible at a glance.</p>
              </div>
              <div className="demo-leader-row">
                <b>1</b>
                <span><strong>Random A</strong><small>+$484.76</small></span>
                <i><em /></i>
                <strong>48.5%</strong>
              </div>
            </div>

            <div className="artifact-frame artifact-frame-wide">
              <div className="artifact-frame-copy">
                <span>02 · Explain</span>
                <h3>Interrogate the result.</h3>
                <p>Move from an interim rank to the value, benchmark relationship, and five holdings producing it.</p>
              </div>
              <div className="demo-dashboard" aria-label="Reconstruction of the stored Noise to Action preview using demonstration values">
                <div className="demo-metrics">
                  <div><span>Current value</span><strong>$1,484.76</strong></div>
                  <div><span>Return</span><strong className="positive">48.48%</strong></div>
                  <div className="demo-chart">
                    <span>Trend vs SPY</span>
                    <svg viewBox="0 0 420 110" role="img" aria-label="Illustrative trend lines based on the stored preview">
                      <path className="chart-grid" d="M0 28H420M0 58H420M0 88H420" />
                      <path className="chart-benchmark" d="M0 83 C55 80 70 94 112 78 S166 70 202 75 S252 56 285 68 S342 53 420 60" />
                      <path className="chart-portfolio" d="M0 82 C54 75 72 94 111 88 S172 74 194 69 S218 30 251 28 S283 49 317 38 S356 31 376 17 S401 25 420 9" />
                    </svg>
                  </div>
                </div>
                <div className="demo-table-wrap">
                  <table>
                    <thead><tr><th>Ticker</th><th>Initial</th><th>Current</th><th>Return</th></tr></thead>
                    <tbody>
                      {previewRows.map((row) => (
                        <tr key={row.ticker}>
                          <th>{row.ticker}</th><td>{row.initial}</td><td>{row.current}</td><td className={row.tone}>{row.change}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="demo-label">Interim reconstruction · values transcribed from the stored dashboard preview, not a final study result</p>
            </div>
          </div>
        </section>

        <section className="technical-section" id="technical-depth" aria-labelledby="technical-title">
          <div className="case-section-heading">
            <div>
              <p className="section-label" id="technical-title">Optional technical depth</p>
            </div>
            <p className="section-intro">Open the system layer you care about: application architecture, deployment, model sampling, or the market-data pipeline behind every number.</p>
          </div>

          <div className="technical-accordions">
            <details>
              <summary><span><b>01</b> Research question and controls</span><i>Open</i></summary>
              <div className="details-body">
                <p>The study asks whether portfolios built from repeated LLM responses perform differently from passive and random baselines, and whether the model portfolios stabilize or drift as sampling increases from 10 to 50 to 100 responses. Six model portfolios are compared with two Python-random portfolios plus SPY and DIA. Every non-benchmark portfolio contains five securities, begins with $1,000, and remains unchanged through the January 2027 conclusion.</p>
                <div className="architecture-flow" aria-label="Experiment comparison groups">
                  <span>6 model portfolios</span><i>+</i><span>2 random controls</span><i>+</i><span>2 benchmarks</span>
                </div>
              </div>
            </details>
            <details>
              <summary><span><b>02</b> Model sampling and portfolio construction</span><i>Open</i></summary>
              <div className="details-body method-stack">
                <div className="method-row"><b>Models</b><p>GPT-4o and Gemini 2.0 were the top available models from their respective labs at the time the portfolios were created. GPT-4o mini is used later for dashboard commentary and is not a portfolio-construction model.</p></div>
                <div className="method-row"><b>Prompt</b><p>One fixed prompt requests exactly five US-listed stocks or ETFs and divides the $1,000 budget evenly across them. It permits no leverage or derivatives and no later rebalancing.</p></div>
                <div className="method-row"><b>Depths</b><p>Each model is sampled independently 10, 50, and 100 times, producing six narrative-derived portfolio candidates.</p></div>
                <div className="method-row"><b>Aggregation</b><p>For each model and sampling depth, all responses are consolidated using both how often each ticker appears and the total portfolio weight it accumulates across those responses. The consolidated result becomes one final five-stock portfolio totaling $1,000.</p></div>
              </div>
            </details>
            <details>
              <summary><span><b>03</b> Market data and calculation pipeline</span><i>Open</i></summary>
              <div className="details-body method-stack">
                <div className="method-row"><b>Ingestion</b><p><code>data_loader.py</code> requests daily, unadjusted closes from Yahoo Finance through yfinance. It normalizes single-level and multi-index responses, coerces price fields to numeric values, removes timezone information, and validates that the expected date and ticker columns exist.</p></div>
                <div className="method-row"><b>Recovery</b><p>The loader first performs a bulk ticker request. If an expected ticker is absent or entirely null, it retries that symbol individually and merges the recovered history into the shared price table.</p></div>
                <div className="method-row"><b>Inception</b><p>Each fixed allocation is divided by its February 5, 2026 close to establish fractional shares. Those share counts remain fixed, so later portfolio movement comes from market prices rather than rebalancing.</p></div>
                <div className="method-row"><b>Valuation</b><p><code>calculations.py</code> reshapes the close table into ticker-date rows, joins prices to the fixed holdings, computes each position as shares multiplied by price, and sums positions by portfolio and date.</p></div>
                <div className="method-row"><b>Returns</b><p>Cumulative price return is calculated from each portfolio's first valid value. The same deterministic layer builds holding snapshots, portfolio rankings, benchmark histories for SPY and DIA, and benchmark-relative comparisons.</p></div>
                <div className="method-row"><b>Insight layer</b><p>GPT-4o mini receives a structured metrics payload only after the calculations finish. It writes the dashboard commentary, while fallback logic preserves a deterministic summary if the API key is unavailable or generation fails.</p></div>
                <div className="method-row"><b>Delivery</b><p><code>export_dashboard_data.py</code> serializes the latest histories, summaries, holdings, and insight record into the frontend's static JSON contract. The React client fetches that artifact with caching disabled so a newly deployed refresh is read immediately.</p></div>
              </div>
            </details>
            <details>
              <summary><span><b>04</b> Tech stack, architecture, and hosting</span><i>Open</i></summary>
              <div className="details-body method-stack">
                <div className="method-row"><b>Frontend</b><p>Next.js 16 and React 19 render the interactive dashboard. The client loads a versioned JSON artifact from <code>/data/dashboard.json</code>, then handles portfolio selection, benchmark switching, drilldowns, and chart state in the browser.</p></div>
                <div className="method-row"><b>Data engine</b><p>Python 3.11 remains the source of truth. pandas and NumPy shape the datasets and calculate the metrics, yfinance retrieves market closes, and the OpenAI Python client generates commentary from an already-computed metrics payload.</p></div>
                <div className="method-row"><b>Boundary</b><p>The analytics layer exports one static JSON contract into the Next.js public directory. The deployed application does not call Yahoo Finance or OpenAI during a visitor request, which keeps secrets and calculation work outside the browser.</p></div>
                <div className="method-row"><b>Automation</b><p>A scheduled GitHub Actions workflow checks the weekday US market window, runs the Python jobs on eligible two-hour intervals, regenerates the insight and dashboard artifacts, and commits changes back to the repository.</p></div>
                <div className="method-row"><b>Hosting</b><p>Vercel builds the <code>web</code> directory as a Next.js project. A committed data refresh can trigger a new deployment, while the OpenAI API key stays in GitHub Actions rather than the Vercel runtime.</p></div>
                <div className="architecture-flow" aria-label="Dashboard deployment architecture">
                  <span>Python analytics</span><i>→</i><span>Static JSON contract</span><i>→</i><span>Next.js on Vercel</span>
                </div>
              </div>
            </details>
          </div>
        </section>

        <section className="case-close" aria-labelledby="close-title">
          <p className="section-label">The takeaway</p>
          <h2 id="close-title">I turned model noise into a living data product.</h2>
          <p>I designed the controlled sampling, consolidated repeated LLM outputs into fixed portfolios, built the deterministic Python analytics pipeline, automated the data refresh, and translated the results into a Next.js dashboard hosted on Vercel.</p>
          <div>
            {project.liveUrl ? <a className="button button-dark" href={project.liveUrl} target="_blank" rel="noreferrer">Explore the live project <span aria-hidden="true">↗</span></a> : null}
            <Link className="text-link" href="/">See another project</Link>
          </div>
        </section>
      </article>

      <footer className="case-footer">
        <div><span>Note</span><p>Interim price returns; not investment advice</p></div>
      </footer>
    </main>
  );
}
