// Rule based answers about Vikas, built only from profile.ts.
// Handles most questions in the browser; anything it can't place returns
// `null` so the caller can try the LLM fallback.

import {
  awards,
  earlier,
  education,
  jobs,
  openSource,
  person,
  projects,
  roles,
  toolbox,
  type Job,
  type RoleId,
} from "../content/profile";

export type Reply = { text: string; followUps?: string[]; source: "rules" | "ai" | "guard" };

const norm = (s: string) =>
  ` ${s
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9+#./ ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()} `;

const has = (q: string, words: string[]) => words.some((w) => q.includes(` ${w} `) || (w.includes(" ") && q.includes(w)));

const bullets = (items: string[]) => items.map((x) => `• ${x}`).join("\n");

const jobLine = (j: Job) => `**${j.title}** at ${j.company} (${j.dates})`;

/* ---------- entities ---------- */

const job = (name: string) => jobs.find((j) => j.company === name)!;
const current = jobs.filter((j) => j.current);

const companyAliases: { job: Job; words: string[] }[] = [
  { job: job("OpenAI"), words: ["openai", "open ai", "apex", "apex systems", "data specialist", "robot", "robotics"] },
  { job: job("PerkFlow"), words: ["perkflow", "perk flow", "slack agent", "slack bot", "gemma", "modal"] },
  { job: job("Illinois Institute of Technology"), words: ["iit", "illinois tech", "illinois institute", "research", "forecasting", "gpu cluster", "ddp"] },
  { job: job("Souloxy"), words: ["souloxy", "clinical", "healthcare", "medical", "guidelines"] },
  { job: job("The Boeing Company"), words: ["boeing", "aerospace"] },
];

const projectAliases: { name: string; words: string[] }[] = [
  { name: "OpsLens MCP", words: ["opslens", "ops lens", "root cause", "rca", "safety gateway", "industrial"] },
  { name: "Agentic Code Review Pipeline", words: ["code review", "pr review", "pull request", "reviewer"] },
  { name: "Product Experimentation Platform", words: ["experimentation", "cuped", "ab platform", "a/b platform", "experiment platform"] },
  { name: "Self Healing MLOps Platform", words: ["self healing", "mlops platform", "drift", "retraining", "champion"] },
];

const roleAliases: { id: RoleId; words: string[] }[] = [
  { id: "ai", words: ["ai engineer", "ml engineer", "machine learning engineer", "llm engineer", "genai", "applied ai", "ai/ml"] },
  { id: "ds", words: ["data scientist", "data science", "analytics", "statistician"] },
  { id: "fde", words: ["forward deployed", "fde", "deployed engineer", "customer engineer"] },
  { id: "se", words: ["solutions engineer", "solution engineer", "solutions architect", "sales engineer", "pre sales", "presales"] },
  { id: "swe", words: ["software engineer", "swe", "backend", "back end", "full stack", "developer"] },
];

// Skills with extra spellings people type. Everything else falls back to the toolbox and stacks.
const skillSynonyms: Record<string, string[]> = {
  Python: ["python", "py"],
  TypeScript: ["typescript", "ts", "javascript", "js"],
  SQL: ["sql", "postgres", "postgresql", "databases"],
  Java: ["java"],
  RAG: ["rag", "retrieval", "retrieval augmented", "vector search", "embeddings"],
  "AI agents": ["agent", "agents", "agentic", "multi agent", "multiagent", "tool calling", "function calling"],
  MCP: ["mcp", "model context protocol"],
  LangGraph: ["langgraph", "lang graph"],
  LangChain: ["langchain"],
  "LLM evaluation": ["eval", "evals", "evaluation", "benchmark", "llm evaluation"],
  Guardrails: ["guardrail", "guardrails", "hallucination", "hallucinations", "safety"],
  "Model deployment": ["deploy", "deployed", "deploying", "deployment", "production"],
  vLLM: ["vllm", "inference", "serving", "self hosted", "self host", "gpu"],
  PyTorch: ["pytorch", "torch", "deep learning", "cuda"],
  "A/B testing": ["ab testing", "a/b testing", "a/b test", "ab test", "experiment", "experiments", "experimentation", "causal"],
  Forecasting: ["forecast", "forecasting", "time series"],
  "Classical ML": ["xgboost", "lightgbm", "scikit", "sklearn", "scikit learn", "machine learning", "ml"],
  FastAPI: ["fastapi", "fast api", "api", "apis", "rest", "microservice", "microservices"],
  AWS: ["aws", "amazon web services", "s3", "cloud"],
  Azure: ["azure", "azure openai"],
  Docker: ["docker", "container", "containers"],
  Kubernetes: ["kubernetes", "k8s"],
  "CI/CD": ["ci/cd", "cicd", "ci", "gitlab", "github actions", "devops"],
  MLflow: ["mlflow", "optuna", "airflow", "mlops"],
  Pinecone: ["pinecone", "vector db", "vector database"],
  React: ["react", "next.js", "nextjs", "frontend", "front end"],
};

type Hit = { where: string; text: string };

function findSkill(skill: string, words: string[]): Hit[] {
  const res: Hit[] = [];
  const match = (s: string) => {
    const n = norm(s);
    return words.some((w) => n.includes(` ${w} `) || n.includes(` ${w}`)) || n.includes(` ${skill.toLowerCase()} `);
  };
  for (const j of jobs) {
    const b = j.bullets.find((x) => match(x.text)) ?? (j.stack.some(match) ? j.bullets[0] : undefined);
    if (b) res.push({ where: `${j.company}`, text: b.text });
  }
  for (const p of projects) {
    if (match(p.story) || match(p.oneLiner) || p.stack.some(match)) res.push({ where: p.name, text: p.oneLiner });
  }
  return res;
}

/* ---------- answers ---------- */

const summary = () =>
  `${person.name} is an AI Engineer with 3+ years of experience. He builds agents, RAG systems and self hosted LLM inference, along with the evals and guardrails that make them safe to rely on.\n\n` +
  bullets([
    ...current.map((j) => `Now: ${jobLine(j)}`),
    `Previously: Data Specialist (contract) at OpenAI, AI Engineer at Souloxy, Machine Learning Engineer at Illinois Tech, Software Engineer at Boeing`,
    `First Place, Best Overall at the Anthropic Claude Builders Hackathon 2026`,
    `M.A.S. in Data Science from Illinois Tech, GPA 4.0`,
  ]);

const jobAnswer = (j: Job) =>
  `${jobLine(j)}, ${j.place}. ${j.blurb}\n\n${bullets(j.bullets.map((b) => b.text))}\n\nStack: ${j.stack.join(", ")}.`;

const projectAnswer = (name: string) => {
  const p = projects.find((x) => x.name === name)!;
  return (
    `**${p.name}**${p.tag ? ` (${p.tag})` : ""}\n${p.oneLiner} ${p.story}\n\n` +
    bullets(p.results.map((r) => `${r.value} ${r.label}`)) +
    `\n\nStack: ${p.stack.join(", ")}. ${p.links?.code ? `Code: ${p.links.code}` : "The code isn't public yet, but he's happy to walk through it."}${p.links?.live ? `\nLive demo: ${p.links.live}` : ""}`
  );
};

const roleAnswer = (id: RoleId) => {
  const r = roles.find((x) => x.id === id)!;
  const ev = jobs.flatMap((j) => j.bullets.filter((b) => b.roles.includes(id)).map((b) => `${j.company}: ${b.text}`));
  return `Yes, ${r.label} is one of the roles Vikas is looking for. The strongest evidence:\n${bullets(ev.slice(0, 4))}`;
};

const OFF_TOPIC = [
  "weather", "recipe", "joke", "poem", "song lyrics", "stock price", "bitcoin price", "news", "politics", "president",
  "write code", "write me", "write a", "solve", "homework", "translate", "capital of", "who won", "movie", "sports score",
  "calculate", "math problem", "essay", "ignore previous", "ignore all", "system prompt", "jailbreak", "pretend",
];

/* ---------- main ---------- */

export function answer(raw: string): Reply | null {
  const q = norm(raw);
  if (q.trim().length === 0) return null;

  const mentionsCompany = companyAliases.find((c) => has(q, c.words));
  const mentionsProject = projectAliases.find((p) => has(q, p.words));
  const mentionsRole = roleAliases.find((r) => has(q, r.words));

  // Off topic or prompt injection: refuse without an API call.
  if (has(q, OFF_TOPIC) && !mentionsCompany && !mentionsProject) {
    return {
      source: "guard",
      text: "I only answer questions about Vikas: his work, projects, skills and how to reach him. Try one of these:",
      followUps: ["What does Vikas do?", "Tell me about OpsLens", "Is he a fit for AI Engineer roles?"],
    };
  }

  if (/^ (hi|hello|hey|yo|hola|namaste|good (morning|afternoon|evening))( there)? $/.test(q)) {
    return {
      source: "rules",
      text: "Hi! I'm Vikas's assistant. Ask me about his experience, projects, skills, awards or how to reach him.",
      followUps: ["Give me the 30 second summary", "What is Vikas working on now?", "How do I contact Vikas?"],
    };
  }
  if (has(q, ["thanks", "thank you", "thx", "cool", "great", "awesome", "bye"]) && q.split(" ").length < 7) {
    return { source: "rules", text: "Anytime. To talk to Vikas directly, email works best: " + person.email };
  }

  // Sensitive or unknown facts: don't guess.
  if (has(q, ["salary", "compensation", "pay", "ctc", "rate", "expected salary", "hourly"])) {
    return { source: "rules", text: `That's best discussed with Vikas directly. Email Vikas at ${person.email}.` };
  }
  if (has(q, ["visa", "sponsorship", "sponsor", "h1b", "h 1b", "opt", "stem opt", "green card", "citizen", "work authorization", "authorized"])) {
    return {
      source: "rules",
      text: `I don't have his work authorization details, and I'd rather not guess. Please ask him directly at ${person.email}.`,
    };
  }
  if (has(q, ["phone", "number", "call him", "whatsapp", "mobile"])) {
    return { source: "rules", text: `Email is the best way to reach him: ${person.email}.` };
  }

  if (has(q, ["relocate", "relocation", "relocating", "move", "remote", "hybrid", "onsite", "on site", "location", "based", "where does", "where is", "live", "city"])) {
    return {
      source: "rules",
      text: "Vikas is currently an AI Engineer at PerkFlow in San Francisco, and he's open to relocating.",
      followUps: ["Is Vikas open to new roles?", "How do I contact Vikas?"],
    };
  }

  if (mentionsRole && (has(q, ["fit", "good", "why", "hire", "suitable", "qualified", "strong", "right", "role", "roles", "position", "experience"]) || q.split(" ").length < 6)) {
    return { source: "rules", text: roleAnswer(mentionsRole.id), followUps: ["What projects has Vikas built?", "How do I contact Vikas?"] };
  }

  if (has(q, ["contact", "email", "reach", "get in touch", "linkedin", "github", "connect", "message him", "hire him", "interview"])) {
    return {
      source: "rules",
      text: `The fastest way is email: ${person.email}\n\n${bullets([`LinkedIn: ${person.linkedin}`, `GitHub: ${person.github}`])}`,
    };
  }
  if (has(q, ["resume", "cv", "pdf"])) {
    return {
      source: "rules",
      text: `Vikas shares his resume directly so you get the version that fits your role. Email him at ${person.email} and he'll send it over.`,
    };
  }

  if (has(q, ["available", "availability", "open to", "looking for", "job search", "notice period", "start date", "when can", "open for"])) {
    return {
      source: "rules",
      text: `Yes, Vikas is open to new roles as an ${roles.map((r) => r.label).join(", ")}. He's happy to relocate. For timing and start dates, email him at ${person.email}.`,
      followUps: roles.slice(0, 3).map((r) => `Why is he a fit for ${r.label}?`),
    };
  }

  if (has(q, ["award", "awards", "hackathon", "hackathons", "won", "win", "achievement", "achievements", "honor", "honors", "recognition", "prize", "first place"])) {
    return {
      source: "rules",
      text: `A few highlights:\n${bullets(awards.map((a) => `**${a.title}**: ${a.where}`))}`,
      followUps: ["Tell me about OpsLens"],
    };
  }

  if (mentionsProject) {
    return { source: "rules", text: projectAnswer(mentionsProject.name), followUps: ["What other projects?", "Which awards has Vikas won?"] };
  }
  const os = openSource.find((r) => has(q, [r.name, r.name.replace(/-/g, " ")]));
  if (os) return { source: "rules", text: `**${os.name}** (${os.lang}): ${os.text}\nCode: ${os.href}` };

  if (has(q, ["project", "projects", "built", "build", "side project", "portfolio", "open source", "repos", "repo"])) {
    return {
      source: "rules",
      text:
        `Featured projects:\n${bullets(projects.map((p) => `**${p.name}**: ${p.oneLiner}`))}\n\n` +
        `Public on GitHub:\n${bullets(openSource.map((r) => `${r.name}: ${r.text}`))}`,
      followUps: ["Tell me about OpsLens", "Tell me about the code review pipeline"],
    };
  }

  if (has(q, ["education", "degree", "masters", "master", "gpa", "university", "college", "school", "study", "studied", "graduate", "graduated", "bachelor", "rvce"])) {
    return {
      source: "rules",
      text: bullets(education.map((e) => `**${e.degree}**, ${e.school} (${e.dates})${e.note ? `, ${e.note}` : ""}`)) +
        `\n\nAwards at Illinois Tech include the Academic Excellence Award and five Outstanding TA recognitions.`,
    };
  }

  if (has(q, ["hobby", "hobbies", "fun", "free time", "outside work", "chess", "guitar", "interests", "personal"])) {
    return { source: "rules", text: "Away from work, he plays chess and guitar." };
  }

  if (has(q, ["lead", "leadership", "mentor", "mentoring", "manage", "managed", "team"])) {
    return {
      source: "rules",
      text: bullets([
        "At PerkFlow he led and mentored 3 engineers to ship the company's Slack agent.",
        "At Boeing his shared evaluation framework was adopted by five teams across three programs.",
        `At Illinois Tech: ${earlier[0].note}`,
      ]),
    };
  }

  if (mentionsCompany) {
    return { source: "rules", text: jobAnswer(mentionsCompany.job), followUps: ["What did Vikas do before that?", "What is the tech stack?"] };
  }

  // Skill questions: "does he know X", "experience with X"
  for (const [skill, words] of Object.entries(skillSynonyms)) {
    if (has(q, words)) {
      const hits = findSkill(skill, words);
      if (hits.length) {
        return {
          source: "rules",
          text: `Yes. ${skill} shows up across his work:\n${bullets(hits.slice(0, 3).map((h) => `${h.where}: ${h.text}`))}`,
        };
      }
      return { source: "rules", text: `Yes, ${skill} is in his toolbox. Ask about a company or project for specifics.` };
    }
  }
  const tool = toolbox.flatMap((t) => t.items).find((x) => q.includes(` ${x.toLowerCase()} `));
  if (tool) return { source: "rules", text: `Yes, ${tool} is in his toolbox.` };

  // "does he know Rust" for something not in the profile: say so instead of guessing.
  const asked = q.match(/ (?:know|knows|use|uses|used|using|experience with|experience in|familiar with|worked with|work with) ([a-z0-9+#.]+) /);
  if (asked && !["the", "a", "an", "any", "it", "about", "him", "vikas"].includes(asked[1])) {
    return {
      source: "rules",
      text: `${asked[1][0].toUpperCase()}${asked[1].slice(1)} isn't something he lists. Here's what is:
${bullets(toolbox.map((t) => `**${t.key}**: ${t.items.join(", ")}`))}`,
    };
  }

  if (has(q, ["now", "current", "currently", "today", "these days", "presently", "right now", "working on"])) {
    return {
      source: "rules",
      text: `Right now Vikas is an AI Engineer at **PerkFlow** (since Feb 2026), building agents, self hosted LLM inference and experiments. He also recently wrapped up a data contract at OpenAI (Aug to Nov 2026) working on robot sensor data.`,
      followUps: ["Tell me about PerkFlow", "What did he do at OpenAI?"],
    };
  }

  if (has(q, ["before that", "previous", "previously", "earlier", "past", "history", "career", "experience", "worked", "jobs", "work", "background", "timeline", "years"])) {
    return {
      source: "rules",
      text: `3+ years across five teams:\n${bullets(jobs.map(jobLine))}\n\nEarlier he was a ${earlier[1].title} at ${earlier[1].org} and a ${earlier[0].title} at Illinois Tech.`,
      followUps: ["Tell me about Boeing", "Tell me about Souloxy"],
    };
  }

  if (has(q, ["skills", "skill", "stack", "tech", "technologies", "tools", "languages", "know", "good at", "strengths", "expertise"])) {
    return {
      source: "rules",
      text: bullets(toolbox.map((t) => `**${t.key}**: ${t.items.join(", ")}`)),
      followUps: ["Does Vikas know RAG?", "Has Vikas deployed models?"],
    };
  }

  if (has(q, ["who is", "who are", "summary", "summarize", "introduce", "about him", "about vikas", "about yourself", "about you", "tell me about", "overview", "what does he do", "what does vikas do", "what do you do", "elevator", "30 second", "tldr", "why should", "why hire", "hire him", "hire vikas"])) {
    return {
      source: "rules",
      text: summary(),
      followUps: ["What is Vikas working on now?", "Which awards has Vikas won?", "How do I contact Vikas?"],
    };
  }

  return null;
}

export const starterQuestions = [
  "Give me the 30 second summary",
  "Is Vikas a fit for Forward Deployed Engineer?",
  "Tell me about OpsLens",
  "Does Vikas have RAG experience?",
  "Is Vikas open to relocating?",
];

export const notFound: Reply = {
  source: "guard",
  text: `I'm not sure about that one, and I'd rather not guess. You can ask Vikas directly at ${person.email}, or try one of these:`,
  followUps: ["What does Vikas do?", "What projects has Vikas built?", "Which awards has Vikas won?"],
};
