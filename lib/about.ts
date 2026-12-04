export const profile = {
  name: "Jacob McCarthy",
  email: "McCarthyJacob19@gmail.com",
  linkedin: "https://www.linkedin.com/in/jacob-mccarthy-/",
  description:
    "I work across AI strategy, agents, data, product, and deployment to turn good ideas into things people can actually use."
};

export const story = {
  hero: "I like figuring out how things work, then making them useful.",
  introduction: [
    "I went from racing snowboards for Team USA to studying business analytics at Boulder, then into market and consumer data as a business analyst. That led to AI strategy, enablement, and now the part I like most: deployment architecture.",
    "In hindsight, the through line is pretty simple: understand how the system works, find the useful move, and help people put it into practice. The setting changed; that instinct did not."
  ],
  perspective:
    "I’m a curious builder. I ask questions, make things, and learn by seeing what happens."
};

export type WorkItem = {
  title: string;
  plain: string;
  technical: string;
};

export const workItems: WorkItem[] = [
  {
    title: "Find a problem worth solving",
    plain:
      "I work with the people closest to the problem, figure out what is actually slowing them down, and decide whether AI is a useful answer.",
    technical:
      "I translate business needs into scoped use cases, success criteria, constraints, and an adoption plan before anything gets built."
  },
  {
    title: "Build the first useful version",
    plain:
      "I prototype quickly enough to learn what works, what breaks, and what people actually want before the idea becomes expensive.",
    technical:
      "I prototype agents, reusable skills, prompts, tools, and evaluation loops, then test the system against real workflows."
  },
  {
    title: "Connect it to the real world",
    plain:
      "A demo only matters if it can work with the information, systems, and rules a team already depends on.",
    technical:
      "I work across models, APIs, data sources, permissions, application logic, and product requirements to turn a prototype into a working system."
  },
  {
    title: "Get it used and keep improving it",
    plain:
      "I help move the work through launch, explain it without the jargon, and pay attention to what happens after people start using it.",
    technical:
      "I support deployment, user enablement, feedback loops, responsible-use guidance, and iteration after go-live."
  }
];

export const facts = [
  { value: "Before", label: "Snowboarder · Team USA" },
  { value: "Boulder", label: "B.S. Business Analytics" },
  { value: "Analyst", label: "Market and consumer data · 2024 NielsenIQ Outstanding Analyst" },
  { value: "Columbia", label: "AI in Business" },
  { value: "AI Ambassador", label: "North American AI Ambassador" },
  { value: "AI", label: "AI Strategy and Enablement" },
  { value: "Now", label: "AI Deployment Architect" }
];

export const education = [
  {
    institution: "University of Colorado Boulder",
    program: "B.S. Business Analytics and Information Management",
    detail: "Where I learned to connect business questions, data, and decisions. I also completed an international business study abroad."
  },
  {
    institution: "Columbia Executive Education",
    program: "AI in Business and Finance",
    detail: "A semester-long course focused on applying AI to business, finance, strategy, and decision-making."
  }
];
