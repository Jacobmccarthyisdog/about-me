export type ProjectStatus = "Live" | "In progress" | "Coming soon";

export type Project = {
  title: string;
  slug: string;
  status: ProjectStatus;
  summary: string;
  description: string;
  liveUrl?: string;
  previewImage?: string;
  tags: string[];
  year: string;
  challenge: string;
  approach: string;
  nextSteps: string[];
};

export const projects: Project[] = [
  {
    title: "Worth the Drive?",
    slug: "worth-the-drive",
    status: "In progress",
    summary: "A Colorado mountain briefing that compares Ikon and Epic destinations using live forecasts, drive context, and source-aware scoring.",
    description: "A personal decision tool inspired by years on snow: where should a Denver rider go tomorrow? The live app covers twelve Colorado pass destinations and shows the evidence behind each mountain. Recommendation scoring stays withheld until official resort reports and routing inputs are complete.",
    liveUrl: "https://worth-the-drive-eta.vercel.app",
    tags: ["Next.js", "Weather Data", "Decision Tool", "Colorado"],
    year: "2026",
    challenge: "Forecasts, resort reports, snowpack stations, and driving conditions update on different schedules and describe different things. A confident answer needs a clear definition of each metric and a visible account of missing data.",
    approach: "The first release connects official NWS forecasts to twelve Colorado pass destinations, uses a fixed Denver departure, and defines a deterministic powder-first score with hard eligibility rules. Resort and route inputs must be verified before a mountain can be ranked.",
    nextSteps: ["Complete permitted official resort report adapters.", "Add representative SNOTEL and CDOT corridor observations.", "Provision routing and database credentials, then enable bounded AI explanations."]
  },
  {
    title: "Noise to Action",
    slug: "noise-to-action",
    status: "Live",
    summary:
      "A live experiment measuring model drift across 10, 50, and 100 repeated GPT-4o and Gemini 2.0 prompts, tracking both answer consistency and the portfolio behavior those responses produce.",
    description:
      "Noise to Action turns a year-long portfolio experiment into a readable live dashboard. It tracks six model-derived portfolios, two Python-random controls, and two market benchmarks from a shared February 2026 inception through the study’s planned conclusion in January 2027.",
    liveUrl: "https://noise-to-action.vercel.app",
    previewImage: "/projects/noise-to-action-home-preview.jpg",
    tags: ["Python", "Next.js", "LLM Research", "Finance"],
    year: "2026",
    challenge:
      "A single model answer is anecdotal, and a single return number says little about how it was produced. The challenge was to turn repeated model responses into controlled portfolios, track them fairly, and communicate interim evidence without implying a finished result.",
    approach:
      "I sampled GPT-4o and Gemini 2.0 at three depths, aggregated recurring tickers and weights into fixed $1,000 portfolios, created Python-random controls, ingested daily Yahoo Finance prices, and built a progressive dashboard over the resulting analytics.",
    nextSteps: [
      "Complete the planned January 2027 final analysis.",
      "Add volatility, drawdown, dividends, and risk-adjusted comparisons.",
      "Expand the random baseline beyond two portfolios for stronger inference."
    ]
  },
  {
    title: "Universal Extraction Tool + Personal Finance Dashboard",
    slug: "universal-extraction-tool-personal-finance-dashboard",
    status: "Live",
    summary:
      "A personal finance dashboard built from parsed PDF, CSV, and Excel statements, with account API connections planned as a second path into the same data model (sample data).",
    description:
      "My financial picture was spread across statements and exports from different accounts. I built a way to bring those files together, check the numbers, and see the whole picture in one dashboard: what came in, what went out, and how my savings and investments were doing. The demo uses sample data, with direct account connections planned next.",
    liveUrl: "https://personal-finance-dashboard-demo.vercel.app",
    previewImage: "/projects/sankey-personal-finance-preview.png",
    tags: ["Extraction", "Personal Finance", "Dashboard", "Data Pipeline"],
    year: "2026",
    challenge:
      "A complete financial picture can require both connected accounts and uploaded statements. Checking, credit-card, brokerage, and retirement data use different layouts and definitions; they need one transaction model that avoids counting a card payment and its underlying purchases twice.",
    approach:
      "The working path reads text-based PDFs with pypdf and routes them to account-specific parsers; CSV and XLSX files take separate parsing paths. It normalizes transactions, applies quality flags, and computes cash flow and net worth before exporting JSON. A future API adapter would feed connected-account transactions into that same model.",
    nextSteps: [
      "Connect supported financial account APIs to the shared transaction model.",
      "Add OCR for scanned or image-only statements.",
      "Add clearer import review and reconciliation steps."
    ]
  }
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
