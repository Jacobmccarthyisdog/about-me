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
    title: "Noise to Action",
    slug: "noise-to-action",
    status: "Live",
    summary:
      "A live experiment measuring model drift across 10, 50, and 100 repeated GPT-4o and Gemini 2.0 prompts, tracking both answer consistency and the portfolio behavior those responses produce.",
    description:
      "Noise to Action turns a year-long portfolio experiment into a readable live dashboard. It tracks six model-derived portfolios, two Python-random controls, and two market benchmarks from a shared February 2026 inception through the study’s planned conclusion in January 2027.",
    liveUrl: "https://noise-to-action.vercel.app",
    previewImage: "/projects/noise-to-action-preview.jpg",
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
      "A financial data extraction pipeline that consolidates API and uploaded statement data into one personal finance dashboard (sample data).",
    description:
      "This project connects to available financial APIs, imports unsupported statement files, parses and cleans both streams, then consolidates everything into one dashboard view for net worth, cash movement, spending, transfers, and investments.",
    liveUrl: "https://personal-finance-dashboard-demo.vercel.app",
    previewImage: "/projects/sankey-personal-finance-preview.png",
    tags: ["Extraction", "Personal Finance", "Dashboard", "Data Pipeline"],
    year: "2026",
    challenge:
      "Personal finance data lives in too many places: API-connected accounts, monthly statements, exports, and file formats that do not naturally fit together.",
    approach:
      "The backend gathers available monthly statement data through financial APIs, accepts uploads for anything not available programmatically, parses those files, then cleans, consolidates, and transforms the combined data before it reaches the dashboard.",
    nextSteps: [
      "Expand supported upload formats and statement patterns.",
      "Add clearer import review and reconciliation steps.",
      "Document the full extraction-to-dashboard data flow."
    ]
  }
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
