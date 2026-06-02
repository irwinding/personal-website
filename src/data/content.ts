export const site = {
  name: "Irwin Ding",
  initials: "ID",
  location: "Singapore",
  timezone: "Asia/Singapore",
  tzLabel: "SGT",
  email: "dingirwin.99@gmail.com",
  phone: "+65 9100 7170",
  linkedin: {
    label: "linkedin.com/in/irwin-ding-705345166",
    href: "https://www.linkedin.com/in/irwin-ding-705345166",
  },
  github: {
    label: "github.com/irwinding",
    href: "https://github.com/irwinding",
  },
  roleLine: "Software Engineer · CSIT, Singapore",
  homeIntro:
    "Software engineer at CSIT in Singapore. Generalist by temperament — I work across frontend, backend, AI, and infrastructure, wherever the interesting problem happens to be.",
  aboutOffhours:
    "I keep up with the latest tools, dig into the code and libraries behind them, break things on purpose to see how they work, and drive things forward when nobody else will. Outside the terminal, I'm also at the gym lifting heavy — same idea, different stack.",
};

export type Highlight = { title: string; body: string };

export const highlights: Highlight[] = [
  { title: "36×", body: "faster deploys after rebuilding CI/CD as infrastructure-as-code." },
  { title: "0 → 1", body: "AI agent sandbox built single-handedly on Kubernetes + gVisor." },
  { title: "HA", body: "PostgreSQL clusters with WAL archiving and point-in-time recovery." },
];

// ─── Experience ───────────────────────────────────────────────

export type Domain = "SWE" | "DS" | "Platform" | "AI";
export type Kind = "full-time" | "internship";

export type Discipline = "App Dev" | "Backend" | "Infra" | "DevOps" | "AI" | "Data" | "Mentorship";

export type ProjectBullet = {
  discipline: Discipline;
  heading: string;
  body: string;
};

export type EngagementProject = {
  id: string;
  name: string;
  blurb: string;
  period?: string;
  stack?: string[];
  bullets: ProjectBullet[];
};

export type Engagement = {
  id: string;
  kind: Kind;
  domains: Domain[];
  title: string;
  company: string;
  period: string;
  location?: string;
  summary?: string;
  /** Project-card layout (preferred for multi-project roles). */
  projects?: EngagementProject[];
  /** Fallback simple grouped layout — used when an engagement has no project breakdown. */
  groups?: { heading: string; bullets: string[] }[];
};

export const engagements: Engagement[] = [
  {
    id: "csit-swe",
    kind: "full-time",
    domains: ["SWE", "Platform", "AI"],
    title: "Software Engineer",
    company: "CSIT",
    period: "Sept 2024 — Present",
    location: "Singapore",
    summary: "Two flagship products — an internal AI platform and a bespoke Java/React product — plus the shared infrastructure that runs them.",
    projects: [
      {
        id: "ai-platform",
        name: "AI Platform",
        blurb: "Self-serve chatbot configuration, RAG ingestion, and a sandboxed runtime for AI agent code execution.",
        stack: [
          "Python",
          "FastAPI",
          "LangGraph",
          "React TypeScript",
          "Cloud Native PostgreSQL",
          "RabbitMQ",
          "Hitachi Object Storage",
          "Kubernetes",
          "gVisor",
          "Keycloak",
          "GitLab",
          "LangSmith",
          "OpenTelemetry",
          "ELK Stack",
        ],
        bullets: [
          {
            discipline: "App Dev",
            heading: "Self-serve chatbot configuration",
            body: "Built a configuration platform letting users wire up RAG sources via web connectors and file uploads — cut onboarding friction and accelerated adoption across teams.",
          },
          {
            discipline: "App Dev",
            heading: "Skills & agents marketplace",
            body: "Shipped a marketplace where teams publish and reuse skills and agent configs instead of copy-pasting prompts and tools between projects.",
          },
          {
            discipline: "Backend",
            heading: "LangGraph agent orchestration",
            body: "Built the agent core on LangGraph with project-scoped system prompt, model, and tools, streaming responses back to the client as SSE.",
          },
          {
            discipline: "Backend",
            heading: "Enterprise integration tools",
            body: "Wrote LangChain tool providers for Confluence, SharePoint, Outlook, Mattermost, and Microsoft Office so projects opt in to exactly the integrations they need.",
          },
          {
            discipline: "Backend",
            heading: "Sandboxed agent runtime",
            body: "Single-handedly set up a Kubernetes Agent Sandbox + gVisor platform so AI agents can execute untrusted code with strong workload isolation at scale.",
          },
          {
            discipline: "Backend",
            heading: "Event-driven services",
            body: "Used a RabbitMQ mediator topology to decouple agent and file-processing services — async processing, message persistence, and retry semantics for reliability.",
          },
          {
            discipline: "Backend",
            heading: "SSE delivery with durable recovery",
            body: "Streamed async job results to the browser over SSE instead of polling — the persistent connection survives user navigation without re-establishing. Persisted event metadata to the database as a recovery layer so in-flight events can be replayed if RabbitMQ goes down mid-flight. Routed events through a fanout exchange and enforced exactly-once processing so each event is handled once and only once regardless of retries.",
          },
          {
            discipline: "DevOps",
            heading: "Agent observability",
            body: "Instrumented agent traces with LangSmith to surface latency and tool-use bottlenecks, informing iterative improvements to prompt and tool-use design.",
          },
        ],
      },
      {
        id: "java-react-product",
        name: "Corporate Data Warehouse",
        blurb: "A self-serve website exposing corporate data to analysts, developers and practitioners — single entry point to Data Catalogue, Data Request, Data View, and a programmatic API for downstream consumers.",
        stack: [
          "Java Spring Boot",
          "Thymeleaf",
          "React TypeScript",
          "MSSQL",
          "Kafka",
          "Kubernetes",
          "Docker",
          "GitLab CI/CD",
          "OpenTelemetry",
          "ELK Stack",
          "Matomo",
        ],
        bullets: [
          {
            discipline: "App Dev",
            heading: "Single entry point for corporate data",
            body: "Built the product website that unifies every data feature — Data Catalogue, Data Request, Data View — under one entry point, replacing a fragmented set of touchpoints with a coherent user-facing surface.",
          },
          {
            discipline: "App Dev",
            heading: "Data Request revamp (COTS → bespoke)",
            body: "Replaced the off-the-shelf Data Request flow with a bespoke implementation, integrated with a shopping-cart-style Data Catalogue so users can browse datasets and submit requests in a single workflow tuned to real operator behaviour.",
          },
          {
            discipline: "App Dev",
            heading: "React frontend",
            body: "Built responsive React interfaces following clean architecture and modular component patterns, partnering directly with users to translate operational workflows into shipped UI.",
          },
          {
            discipline: "Backend",
            heading: "Java / Spring APIs",
            body: "Architected scalable Spring Boot services using a layered Controller / Service / Repository architecture — clear seams between HTTP, business logic, and persistence — and built end-to-end with test-driven development (unit tests at the service layer, integration tests at the controller and repository boundaries) so refactors stayed safe. REST endpoints also expose corporate data as a programmatic API for downstream consumers.",
          },
          {
            discipline: "Backend",
            heading: "Templated email with Thymeleaf",
            body: "Used Thymeleaf as a server-side templating engine for transactional emails — request confirmations, status updates, approval notifications — keeping the email surface in version control alongside the code that triggers it.",
          },
          {
            discipline: "DevOps",
            heading: "CI/CD overhaul",
            body: "Migrated internal pipelines and refactored CI/CD scripts into reusable templates for maintainability and readability — deployment time dropped from 3 hours to 5 minutes (36× faster).",
          },
          {
            discipline: "DevOps",
            heading: "Infrastructure-as-code + cluster split",
            body: "Codified environments as version-controlled IaC and split the single shared cluster into separate prod and staging clusters — reproducible environments, no drift, safer promotions, and a clean blast-radius boundary between staging experiments and production traffic.",
          },
          {
            discipline: "DevOps",
            heading: "Observability",
            body: "Piped application logs to Elastic via the OpenTelemetry Collector, built Kibana dashboards to monitor traffic, and wired error-condition alerts into team chat so the team sees regressions before users do.",
          },
          {
            discipline: "DevOps",
            heading: "Product analytics",
            body: "Instrumented Matomo to analyse user interaction and behaviour — closing the loop on whether shipped features were actually being used and informing the next round of UX decisions.",
          },
          {
            discipline: "Mentorship",
            heading: "Onboarding and ramp-up",
            body: "Mentored an incoming intern through their first weeks on the project — walked them through the codebase and layered architecture, set up their local environment, and helped them pick a first ticket sized to build confidence without stalling on unfamiliar tooling.",
          },
          {
            discipline: "Mentorship",
            heading: "Pairing and code review",
            body: "Paired on tricky changes, reviewed pull requests with a focus on the 'why' behind each comment, and gave concrete feedback on naming, tests, and code structure so the intern internalised the team's standards rather than just patching them in.",
          },
          {
            discipline: "Mentorship",
            heading: "Growth and ownership",
            body: "Coached the intern toward owning small features end-to-end — from clarifying requirements with users to shipping behind a test suite — and used weekly check-ins to surface blockers early and adjust the difficulty of their work as they ramped up.",
          },
        ],
      },
    ],
  },
  {
    id: "intern-govtech",
    kind: "internship",
    domains: ["DS", "AI"],
    title: "Quantitative Strategy Intern",
    company: "GovTech",
    period: "Jan 2023 — Dec 2023",
    location: "Singapore",
    summary: "Built data pipelines and fine-tuned LLMs to support model development on large-scale datasets.",
    groups: [
      {
        heading: "Highlights",
        bullets: [
          "Built end-to-end ETL pipelines and performed feature engineering to prepare large-scale datasets for model training.",
          "Fine-tuned LLMs (e.g. DistilBERT) using Bayesian Optimization on AWS SageMaker and HuggingFace.",
          "Applied NLP, clustering (HDBSCAN, DBSCAN, K-means), and classification techniques for data analysis and model development.",
        ],
      },
    ],
  },
  {
    id: "intern-mdaq",
    kind: "internship",
    domains: ["DS"],
    title: "Data Science Intern",
    company: "M-Daq",
    period: "May 2022 — Oct 2022",
    location: "Singapore",
    summary: "Built time-series forecasting models and benchmarked their performance.",
    groups: [
      {
        heading: "Highlights",
        bullets: [
          "Implemented Facebook Prophet and LSTM models for time-series forecasting.",
          "Used cross-validation and grid-search cross-validation for hyper-parameter tuning.",
          "Ran appropriate statistical tests to compare performance across models.",
        ],
      },
    ],
  },
];

export const allDomains: Domain[] = ["SWE", "DS", "Platform", "AI"];

// ─── Projects ─────────────────────────────────────────────────

export type ProjectLink = { label: string; href: string };

export type Project = {
  id: string;
  title: string;
  blurb: string;          // one-liner shown collapsed
  period?: string;
  tags: string[];
  status?: "live" | "wip" | "archived";
  links?: ProjectLink[];
  details: string[];      // paragraphs shown when expanded
  highlights?: string[];  // bullets shown when expanded
};

export const projects: Project[] = [
    {
    id: "langchain-kubernetes-agent-sandbox",
    title: "langchain-kubernetes-agent-sandbox",
    blurb: "An open-source pip library that plugs Kubernetes pod sandboxes into LangChain's deepagents framework so agents can run code in isolated containers.",
    period: "2026",
    tags: ["Open source", "PyPI", "Python", "Kubernetes", "LangChain"],
    status: "live",
    links: [
      { label: "PyPI — pip install langchain-kubernetes-agent-sandbox", href: "https://pypi.org/project/langchain-kubernetes-agent-sandbox/" },
      { label: "GitHub", href: "https://github.com/irwinding/langchain-kubernetes-agent-sandbox" },
    ],
    details: [
      "An open-source Python package (MIT-licensed, installable via `pip install langchain-kubernetes-agent-sandbox`) that bridges k8s-agent-sandbox and LangChain's deepagents. The motivation was simple: agent frameworks want a shell and filesystem, and the safest place to give them one is a pod you can tear down.",
      "It exposes two usage patterns. As a persistent backend, a single pod becomes the agent's working filesystem and shell across a stateful session. As an ephemeral tool, each invocation spawns a fresh pod, runs the code, and returns the result — stateless and disposable. The library implements a BaseSandbox protocol with command execution, file upload/download, configurable per-call timeouts, and virtual-filesystem seeding for tool mode.",
    ],
    highlights: [
      "Two integration modes: persistent backend (stateful session) and ephemeral per-call tool (stateless).",
      "Implements BaseSandbox with exec, upload, and download primitives; per-sandbox or per-call timeouts.",
      "Virtual filesystem seeding for tool mode — drop files into the sandbox before the agent runs.",
      "Pure kubeconfig-driven cluster access; no extra control plane to operate.",
    ],
  },
  {
    id: "fyp-dynamic-evt",
    title: "Dynamic Extreme Value Models for Finance",
    blurb: "NTU final year project on forecasting extreme financial events — does a non-linear neural network actually beat logistic regression at predicting threshold exceedances modelled by a Generalised Pareto Distribution?",
    period: "2024",
    tags: ["Academic", "Quant Finance", "Extreme Value Theory", "PyTorch", "PCA"],
    status: "archived",
    links: [
      { label: "GitHub", href: "https://github.com/irwinding/FYP" },
    ],
    details: [
      "My undergraduate FYP at NTU SCSE, supervised within the BSc in Data Science and Artificial Intelligence. The work builds on Bee et al.'s dynamic extreme value model — a logit for the probability of an exceedance, combined with a Generalised Pareto Distribution for the size of the excess — and asks the obvious follow-up: with everyone reaching for deep learning, does a non-linear feed-forward neural network actually do better than plain logistic regression on what is ultimately a binary outcome?",
      "Threshold selection is a problem in itself: too high and the dataset collapses to all zeros; too low and the 'extremes' stop being extreme. I implemented an algorithm that sweeps thresholds downward and uses a Cramer–von Mises goodness-of-fit test to pick the highest threshold under which the excesses still credibly follow a GPD. Features were generated with tsfresh (~700 timeseries descriptors per window) and compressed via PCA to keep the model away from the curse of dimensionality.",
      "Empirical analysis used 2015, 2016, and 2017 equity loss data. The headline finding was sobering for the deep-learning instinct: across the three years, the parsimonious logistic regression held its own against the non-linear network — a useful reminder that model complexity isn't free, and that for genuinely binary, low-signal problems the simpler model is often the honest choice.",
    ],
    highlights: [
      "Adapted a dynamic EVT framework (logit × Generalised Pareto Distribution) for exceedance forecasting on equity loss series.",
      "Built a threshold-selection routine using the Cramer–von Mises test to pick the highest threshold under which the excesses still pass a GPD fit.",
      "Engineered ~700 timeseries features with tsfresh and used PCA for dimensionality reduction before feeding the model.",
      "Compared a feed-forward neural network against logistic regression across 2015–2017 data and found the simpler model was competitive — complexity wasn't paying its rent.",
    ],
  },
];

// ─── Education & Skills ───────────────────────────────────────

export type Education = {
  school: string;
  location: string;
  period: string;
  degree: string;
  detail: string;
};

export const education: Education[] = [
  {
    school: "Nanyang Technological University",
    location: "Singapore",
    period: "Aug 2020 — Jun 2024",
    degree: "BSc, Data Science and Artificial Intelligence",
    detail: "GPA 4.63 / 5.0",
  },
];

export const skills: Record<string, string[]> = {
  Languages: ["Python", "Java", "TypeScript", "SQL"],
  Backend: [
    "FastAPI",
    "Spring Boot",
    "LangGraph",
    "LangChain",
    "Thymeleaf",
    "REST",
    "SSE",
  ],
  Frontend: ["React", "Tailwind CSS", "Vite"],
  "Data & Messaging": [
    "PostgreSQL",
    "CloudNativePG",
    "MSSQL",
    "RabbitMQ",
    "Kafka",
    "MinIO",
    "Hitachi Object Storage",
  ],
  Infrastructure: [
    "Kubernetes",
    "gVisor",
    "Docker",
    "GitLab CI/CD",
    "Infrastructure-as-Code",
    "Keycloak",
  ],
  Observability: [
    "OpenTelemetry",
    "LangSmith",
    "ELK Stack",
    "Grafana",
    "Matomo",
  ],
  "ML & Data Science": [
    "PyTorch",
    "HuggingFace",
    "AWS SageMaker",
    "tsfresh",
    "PCA",
    "Bayesian Optimization",
  ],
};

// ─── Nav & page metadata ──────────────────────────────────────

export const navLinks = [
  { label: "Home",       to: "/" },
  { label: "Experience", to: "/experience" },
  { label: "Projects",   to: "/projects" },
  { label: "About",      to: "/about" },
  { label: "Contact",    to: "/contact" },
];

export const pageMeta: Record<string, { index: string; title: string }> = {
  "/":           { index: "01 / 05", title: "Home" },
  "/experience": { index: "02 / 05", title: "Experience" },
  "/projects":   { index: "03 / 05", title: "Projects" },
  "/about":      { index: "04 / 05", title: "About" },
  "/contact":    { index: "05 / 05", title: "Contact" },
};
