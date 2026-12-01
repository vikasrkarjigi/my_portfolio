// Single source of truth for the site. Titles and numbers follow the two main
// resumes (AI Engineer, Data Scientist + AI Engineer) so nothing here contradicts them.

export type RoleId = "ai" | "ds" | "fde" | "se" | "swe";

export const roles: { id: RoleId; label: string; short: string; pitch: string }[] = [
  {
    id: "ai",
    label: "AI Engineer",
    short: "AI",
    pitch:
      "Agents, retrieval and self hosted models, each one measured against a real eval set before anyone relies on it.",
  },
  {
    id: "ds",
    label: "Data Scientist",
    short: "DS",
    pitch:
      "Experiments with the guardrail metrics written down before launch, and forecasts that survive walk forward testing.",
  },
  {
    id: "fde",
    label: "Forward Deployed Engineer",
    short: "FDE",
    pitch:
      "I start with someone else's messy data and a real problem, and I stay until they are using what we built.",
  },
  {
    id: "se",
    label: "Solutions Engineer",
    short: "SE",
    pitch:
      "Systems people can trust because every answer shows its source, plus the patience to roll them out across teams.",
  },
  {
    id: "swe",
    label: "Software Engineer",
    short: "SWE",
    pitch:
      "Services with latency budgets, CI/CD, tests and the boring reliability that lets other teams build on top.",
  },
];

export const person = {
  name: "Vikas Ravikumar Karjigi",
  shortName: "Vikas",
  headline: "AI Engineer",
  email: "vikasravikarjigi26@gmail.com",
  linkedin: "https://www.linkedin.com/in/vikasrkarjigi/",
  github: "https://github.com/vikasrkarjigi",
  site: "https://vkarjigi-portfolio.vercel.app",
  status: "Open to new roles · Happy to relocate",
};

export type Bullet = { text: string; roles: RoleId[] };

export type Job = {
  company: string;
  title: string;
  dates: string;
  place: string;
  blurb: string;
  current?: boolean;
  metric: { value: string; label: string };
  bullets: Bullet[];
  stack: string[];
};

export const jobs: Job[] = [
  {
    company: "PerkFlow",
    title: "AI Engineer",
    dates: "Feb 2026 to Present",
    place: "San Francisco, CA",
    blurb: "Agents, inference and experiments for an employee perks platform.",
    current: true,
    metric: { value: "97%", label: "grounded answers from the Slack agent" },
    bullets: [
      {
        text: "Led and mentored 3 engineers to ship a tool calling Slack agent over live company data, with tenant isolation and self loop protection, reaching 97% company grounded answers on a 403 query eval harness.",
        roles: ["ai", "fde", "se"],
      },
      {
        text: "Deployed Gemma 4 with vLLM and bfloat16 on Modal A10G GPUs behind an OpenAI compatible FastAPI endpoint serving 10 concurrent requests, growing internal AI usage by 38%.",
        roles: ["ai", "swe"],
      },
      {
        text: "Launched a recommendation ranking model through an A/B test with guardrail metrics, sample size and significance thresholds set up front, lifting feature adoption 18% and top 10 acceptance 21%.",
        roles: ["ds", "ai"],
      },
      {
        text: "Shipped an insights microservice on FastAPI with Azure OpenAI and Perplexity Sonar that returns structured JSON with sources, reaching 75% citation grounding across 350 production recommendations.",
        roles: ["ai", "se", "swe"],
      },
    ],
    stack: ["Python", "FastAPI", "vLLM", "Modal", "Azure OpenAI", "Slack API"],
  },
  {
    company: "OpenAI",
    title: "Data Specialist (Contract, via Apex Systems)",
    dates: "Aug 2026 to Nov 2026",
    place: "San Francisco, CA",
    blurb: "Kept robot sensor data clean enough to train on.",
    metric: { value: "25%", label: "less manual QA time" },
    bullets: [
      {
        text: "Built Python validation tooling on S3 for robot sensor data across 20+ collection sessions a week, cutting session retakes by 15%.",
        roles: ["fde", "ds", "swe"],
      },
      {
        text: "Built a TypeScript review app where an LLM flags protocol deviations and odd sensor readings before a human signs off, cutting manual QA time by 25% while keeping data integrity above 98%.",
        roles: ["ai", "fde", "se", "swe"],
      },
    ],
    stack: ["Python", "TypeScript", "AWS S3", "LLMs"],
  },
  {
    company: "Illinois Institute of Technology",
    title: "Machine Learning Engineer",
    dates: "Jun 2025 to May 2026",
    place: "Chicago, IL",
    blurb: "Forecasting research on a GPU cluster.",
    metric: { value: "62%", label: "faster training on four V100s" },
    bullets: [
      {
        text: "Scaled training to a 4 GPU Tesla V100 cluster with PyTorch DDP and CUDA, cutting training time 62% across six model families.",
        roles: ["ai", "swe"],
      },
      {
        text: "Built forecasting models that use Mistral and Llama embeddings as features across rolling time splits, beating LSTM baselines by 35% on error over 25 walk forward windows.",
        roles: ["ds", "ai"],
      },
      {
        text: "Ran 300 Optuna trials tracked in MLflow, making model iteration 61% faster.",
        roles: ["ds"],
      },
    ],
    stack: ["PyTorch", "CUDA", "Optuna", "MLflow", "Hugging Face"],
  },
  {
    company: "Souloxy",
    title: "AI Engineer",
    dates: "Oct 2025 to Jan 2026",
    place: "Remote",
    blurb: "A clinical assistant where a wrong answer actually matters.",
    metric: { value: "72%", label: "fewer hallucinations" },
    bullets: [
      {
        text: "Built an agentic clinical RAG assistant with LangGraph and Azure OpenAI over 8,000 guidelines ingested from S3 into Pinecone, cutting clinician time to answer by 60%, from 8 minutes to 3.2.",
        roles: ["ai", "fde", "se"],
      },
      {
        text: "Designed a guardrail agent that checks every answer against its sources and refines or retries within bounded limits, cutting hallucinations 72% and lifting citation coverage to 90% across 500 clinical eval queries.",
        roles: ["ai", "ds", "se"],
      },
    ],
    stack: ["LangGraph", "Azure OpenAI", "Pinecone", "AWS S3", "FastAPI"],
  },
  {
    company: "The Boeing Company",
    title: "Software Engineer",
    dates: "Aug 2022 to Jul 2024",
    place: "Bengaluru, India",
    blurb: "Backend services and ML tooling for engineering teams.",
    metric: { value: "15K", label: "requests a day at 99.9% uptime" },
    bullets: [
      {
        text: "Migrated a legacy batch reporting workflow off two on prem servers into containerized Python services on AWS, cutting processing time 85% and saving $40K a year.",
        roles: ["swe", "fde"],
      },
      {
        text: "Owned 20+ FastAPI endpoints serving model outputs to 6 internal apps at 15K requests a day, with 200 ms p95 and 99.9% uptime.",
        roles: ["swe", "ai"],
      },
      {
        text: "Set up GitLab CI/CD that took releases from 2 days to 30 minutes at 85% test coverage.",
        roles: ["swe"],
      },
      {
        text: "Created a semantic search service over 20K+ engineering documents, so 200+ engineers find a maintenance procedure in under a minute instead of 15.",
        roles: ["ai", "fde", "se"],
      },
      {
        text: "Packaged model evaluation and deployment into one shared framework that five teams adopted across three programs, saving $60K a year.",
        roles: ["se", "ds", "swe"],
      },
      {
        text: "Modeled early warning downtime risk with LightGBM, XGBoost and logistic regression, picked the production model on ROC AUC, precision and recall, and surfaced scores in Tableau to cut downtime 33%.",
        roles: ["ds"],
      },
    ],
    stack: ["Python", "FastAPI", "AWS", "Docker", "GitLab CI/CD", "SQL"],
  },
];

export const earlier: { title: string; org: string; note: string; href?: string }[] = [
  {
    title: "Graduate Teaching Assistant",
    org: "Illinois Institute of Technology",
    note: "Taught data preparation and analysis. Picked up the Outstanding TA Award five times in a row.",
  },
  {
    title: "Build Fellow, Data Science",
    org: "Open Avenues Foundation",
    note: "Built a computer vision pipeline that finds highlight moments in volleyball footage (88% F1) and cuts the reel automatically.",
    href: "https://github.com/vikasrkarjigi/Automated-Sports-Content-Generation",
  },
];

export type Project = {
  name: string;
  tag?: string;
  oneLiner: string;
  story: string;
  results: { value: string; label: string }[];
  stack: string[];
  links?: { code?: string; live?: string };
};

export const projects: Project[] = [
  {
    name: "OpsLens MCP",
    tag: "First Place · Anthropic Claude Builders Hackathon 2026",
    oneLiner: "Five agents figure out why an industrial machine failed. None of them can touch the plant without passing a gate written in plain code.",
    story:
      "Agents debate the incident over two rounds and pull evidence through a real MCP server, streaming every step live. Every tool call passes a deterministic safety gateway in Python that the model cannot override, and anything that acts in the world waits as a draft for a human.",
    results: [
      { value: "5", label: "agents, two debate rounds" },
      { value: "0", label: "false positives on legitimate calls" },
      { value: "1st", label: "place, Best Overall" },
    ],
    stack: ["Python", "FastAPI", "MCP", "Claude", "Next.js", "SSE"],
    links: { code: "https://github.com/vikasrkarjigi/opslens-mcp", live: "https://opslens-mcp.vercel.app" },
  },
  {
    name: "Agentic Code Review Pipeline",
    oneLiner: "A pull request reviewer that runs static analysis, searches past issues and reads the codebase before it says anything.",
    story:
      "Built with LangGraph and MCP. Hybrid search and prompt caching keep it fast and cheap enough to run on every PR.",
    results: [
      { value: "68%", label: "of bugs caught on 200 real PRs" },
      { value: "< 45s", label: "per review" },
      { value: "$0.04", label: "per review" },
    ],
    stack: ["LangGraph", "MCP", "Pinecone", "FastAPI", "AWS"],
  },
  {
    name: "Product Experimentation Platform",
    oneLiner: "End to end A/B testing in Python and SQL, from power analysis to the final call.",
    story:
      "CUPED variance reduction shrinks the sample you need, and power analysis plus guardrail checks run automatically on every test.",
    results: [
      { value: "20%", label: "smaller required sample" },
      { value: "1M+", label: "product events" },
    ],
    stack: ["Python", "SQL", "CUPED", "Causal Inference"],
  },
  {
    name: "Self Healing MLOps Platform",
    oneLiner: "Models that notice they are drifting and retrain themselves, with a champion and challenger check before anything ships.",
    story:
      "PySpark feature pipelines on Databricks watch 20 signals with PSI and KS monitors. Airflow runs the promotion cycle and MLflow keeps the record.",
    results: [
      { value: "92%", label: "correct retrain triggers" },
      { value: "< 35 min", label: "full promotion cycle" },
    ],
    stack: ["PySpark", "Databricks", "MLflow", "Airflow", "AWS"],
  },
];

export const openSource = [
  {
    name: "hindsight",
    href: "https://github.com/vikasrkarjigi/hindsight",
    text: "Your team's engineering history (commits, PRs, postmortems) as an MCP tool an agent can call mid task.",
    lang: "Python",
  },
  {
    name: "sunset",
    href: "https://github.com/vikasrkarjigi/sunset",
    text: "An agent that rewrites legacy scripts, then proves the rewrite matches the original byte for byte.",
    lang: "TypeScript",
  },
  {
    name: "latenseer-uq-research",
    href: "https://github.com/vikasrkarjigi/latenseer-uq-research",
    text: "Research on how well a latency model's confidence holds up when its assumptions go wrong.",
    lang: "Python",
  },
];

export const awards = [
  {
    mark: "01",
    title: "First Place, Best Overall",
    where: "Anthropic Claude Builders Hackathon 2026 · Illinois Tech",
  },
  {
    mark: "02",
    title: "Second Place",
    where: "HackWithChicago 3.0 at Microsoft Chicago · 15 teams, 8 hours, healthcare agents",
  },
  {
    mark: "4.0",
    title: "Academic Excellence Award",
    where: "Dept. of Applied Mathematics and Computer Science · Illinois Tech",
  },
  {
    mark: "×5",
    title: "Outstanding Teaching Assistant",
    where: "Five recognitions in a row · Illinois Tech",
  },
  {
    mark: "UPE",
    title: "Upsilon Pi Epsilon Inductee",
    where: "International honor society for computing",
  },
];

export const stats = [
  { value: 97, suffix: "%", label: "grounded answers from the PerkFlow Slack agent" },
  { value: 72, suffix: "%", label: "fewer hallucinations in a clinical assistant" },
  { value: 60, prefix: "$", suffix: "K", label: "saved a year by a framework five teams adopted" },
  { value: 3, suffix: "+", label: "years shipping software people depend on" },
];

export const education = [
  {
    degree: "Master of Applied Science, Data Science",
    school: "Illinois Institute of Technology",
    dates: "Aug 2024 to May 2026",
    note: "GPA 4.0 / 4.0",
  },
  {
    degree: "B.E., Electronics and Communication",
    school: "RV College of Engineering, Bengaluru",
    dates: "Aug 2018 to Aug 2022",
    note: "",
  },
];

export const toolbox: { key: string; items: string[] }[] = [
  { key: "languages", items: ["Python", "TypeScript", "SQL", "Java"] },
  { key: "agents", items: ["LangGraph", "LangChain", "MCP", "tool calling", "RAG", "evals", "guardrails"] },
  { key: "models", items: ["OpenAI", "Claude", "Azure OpenAI", "Gemini", "Gemma", "vLLM", "Hugging Face"] },
  { key: "ml", items: ["PyTorch", "scikit-learn", "LightGBM", "XGBoost", "A/B testing", "forecasting"] },
  { key: "backend", items: ["FastAPI", "Node.js", "Next.js", "React", "PostgreSQL", "Pinecone"] },
  { key: "infra", items: ["AWS", "Docker", "Kubernetes", "Modal", "GitHub Actions", "MLflow", "Airflow", "Langfuse"] },
];
