// Central source of truth for the Projects section and the case-study modal.
// Each project carries a `caseStudy` block so the modal can tell the full story:
// the problem, the architecture, the hardest bug, and what I'd do differently.
// Order here is the display order; the `num` is the badge shown on each card.

export const projects = [
  {
    id: "mandimitra-ai",
    num: "01",
    title: "MandiMitra AI – Voice-First Mandi Assistant",
    tagline: "Record a mandi sale by speaking — in Hindi, Hinglish or English.",
    description:
      "A multilingual, voice-first transaction assistant for agricultural mandi traders. Speak a sale aloud and Gnani Prisma STT transcribes it, a sale extractor parses quantity, rate and party, decimal.js computes paise-accurate totals, and the user confirms before it's saved — with CSV/PDF exports, analytics, and JWT-secured APIs.",
    image:
      "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=1200&auto=format&fit=crop&q=70",
    technologies: [
      "React 19",
      "TypeScript",
      "Vite",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Gnani STT/TTS",
      "Zod",
      "decimal.js",
    ],
    category: "AI",
    demoLink: "https://mandi-mitra-ai-rho.vercel.app/",
    githubLink: "https://github.com/JiteshJain123/MandiMitra-AI",
    featured: true,
    accent: "from-amber-500 to-orange-500",
    caseStudy: {
      metrics: [
        { value: "3", label: "Languages supported" },
        { value: "Paise", label: "Decimal accuracy" },
        { value: "Voice", label: "First-class input" },
      ],
      problem:
        "Mandi traders close dozens of sales a day, often with hands full and no time to type into a form. Existing apps assume a keyboard and English. I wanted a tool where a trader simply speaks the sale in their own language — Hindi, Hinglish or English — and gets a precise, confirmed record, with money maths that never drifts by a paisa.",
      architecture: [
        { label: "React 19 UI", sub: "Vite · voice capture + confirm step", color: "from-amber-500 to-orange-500" },
        { label: "Gnani Prisma STT", sub: "multilingual speech → text", color: "from-blue-500 to-cyan-500" },
        { label: "Sale Extractor", sub: "qty · rate · party parsing + Zod", color: "from-violet-500 to-fuchsia-500" },
        { label: "decimal.js Engine", sub: "paise-accurate totals", color: "from-emerald-500 to-teal-500" },
        { label: "Express 5 + MongoDB", sub: "JWT APIs · validation · rate limit", color: "from-sky-500 to-indigo-500" },
        { label: "Gnani Timbre TTS", sub: "spoken confirmation back", color: "from-rose-500 to-pink-500" },
      ],
      features: [
        "Voice-first workflow: speak a sale in Hindi, Hinglish or English via Gnani Prisma STT",
        "Precise sale extraction with Zod-validated structured output and a user confirmation step",
        "decimal.js calculations for paise-level accuracy — no floating-point money errors",
        "Duplicate-sale prevention so a repeated utterance never double-books a transaction",
        "Transaction tracking with CSV/PDF exports, analytics, and JWT-authenticated APIs with rate limiting",
      ],
      hardestBug: {
        title: "Floating-point money and duplicate transactions under voice retries",
        body: "Early totals drifted by fractions of a rupee because JavaScript numbers can't represent decimal money exactly, and a trader repeating a sale (or a flaky STT retry) occasionally booked the same transaction twice. I moved every monetary calculation onto decimal.js so arithmetic stays exact to the paise, and added a duplicate-prevention guard keyed on the parsed sale plus a short time window, so a repeated utterance resolves to the same confirmed record instead of a second one.",
      },
      learnings: [
        "Add offline-first queueing so sales recorded with poor mandi connectivity sync when the network returns.",
        "Expand the sale grammar with a small fine-tuned parser for regional crop names and units.",
        "Layer per-trader analytics dashboards with trend detection on top of the exported data.",
      ],
    },
  },
  {
    id: "contextos-ai",
    num: "02",
    title: "ContextOS AI – AI Project Workspace",
    tagline: "A project manager whose AI actually understands your project.",
    description:
      "AI-powered project management workspace with a context-aware assistant (Gemini + RAG over project memory), agentic task creation, document-to-task extraction (PDF/DOCX), Kanban, calendar & timeline views, and a rule-based insights engine — with SSE-streamed AI responses.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&auto=format&fit=crop&q=70",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Express 5",
      "PostgreSQL",
      "Prisma",
      "Gemini AI",
      "RAG",
      "Clerk",
    ],
    category: "AI",
    demoLink: "https://contextos-ai.vercel.app",
    githubLink: "https://github.com/JiteshJain123/contextos-ai",
    featured: true,
    accent: "from-violet-500 to-fuchsia-500",
    caseStudy: {
      metrics: [
        { value: "RAG", label: "Grounded answers" },
        { value: "SSE", label: "Real-time streaming" },
        { value: "21", label: "Insight types" },
      ],
      problem:
        "Most task trackers bolt a generic chatbot onto a board — it can't see your tasks, docs, or history, so its advice is guesswork. I wanted an assistant that answers from your actual project: your tasks, your uploaded documents, your milestones — and can act on them, not just talk.",
      architecture: [
        { label: "Next.js 16 UI", sub: "App Router · React 19 · TanStack Query", color: "from-blue-500 to-cyan-500" },
        { label: "Express 5 API", sub: "controller → service → repository", color: "from-emerald-500 to-teal-500" },
        { label: "RAG Engine", sub: "embeddings + cosine similarity search", color: "from-violet-500 to-fuchsia-500" },
        { label: "Gemini", sub: "streaming chat · planning · breakdown", color: "from-amber-500 to-orange-500" },
        { label: "PostgreSQL", sub: "Prisma · project memory store", color: "from-sky-500 to-indigo-500" },
      ],
      features: [
        "Context-aware assistant that answers grounded in your own tasks & documents via RAG",
        "Agentic actions — the assistant can create and update tasks after a confirm step",
        "Document understanding: upload PDF/DOCX/TXT → extracted, suggested tasks in one click",
        "Insights engine flags overdue work, bottlenecks and per-project health scores",
        "Kanban board, calendar, and Gantt-style timeline with milestones",
      ],
      hardestBug: {
        title: "Streaming answers that referenced stale project memory",
        body: "Answers sometimes cited tasks that had just been renamed or deleted. The embeddings powering retrieval were written once and never invalidated, so the cosine-similarity search surfaced outdated vectors. I moved embedding writes into the task/document mutation path and re-embedded on change, then layered a freshness check before injecting context into the prompt. Debugging it meant tracing a single question through embed → retrieve → prompt-assemble → SSE stream and logging what actually got injected at each hop.",
      },
      learnings: [
        "Swap the in-process cosine search for a real vector store (pgvector or Pinecone) so retrieval scales past a single project's memory.",
        "Add an evaluation harness for the RAG layer — golden Q&A pairs scored on retrieval hit-rate, so prompt/embedding changes are measurable instead of vibes.",
        "Introduce a job queue for embedding + document parsing so large uploads don't block the request path.",
      ],
    },
  },
  {
    id: "ashvini",
    num: "03",
    title: "Ashvini – Satellite Awareness & Collision Monitoring",
    tagline: "A deep dive into orbital collision-risk and space-weather monitoring.",
    description:
      "An in-depth study and documentation of an MIT-licensed satellite situational-awareness platform: satellite data ingestion, SGP4 propagation, collision-risk analysis, manoeuvre detection and NOAA space-weather monitoring — fronted by a Three.js 3D orbital visualization with Web Workers and SSE live event streaming. Explored, documented and republished as a standalone repository.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&auto=format&fit=crop&q=70",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "LightGBM",
      "PyTorch",
      "ONNX",
      "TypeScript",
      "Three.js",
      "SGP4",
      "SSE",
    ],
    category: "Systems",
    demoLink: "https://ashvini-iota.vercel.app/",
    githubLink: "https://github.com/JiteshJain123/Ashvini",
    featured: false,
    accent: "from-sky-500 to-indigo-500",
    caseStudy: {
      metrics: [
        { value: "SGP4", label: "Orbit propagation" },
        { value: "3D", label: "Three.js visualization" },
        { value: "ML", label: "Risk + manoeuvre models" },
      ],
      problem:
        "Satellite situational awareness is a dense, high-stakes domain — collision risk, orbital manoeuvres and space weather all feed into whether a satellite stays safe. I took an MIT-licensed codebase and set out to genuinely understand it end to end: how data is ingested, how risk is computed, and how it all reaches an operator, then documented and republished it as a clean standalone repository.",
      architecture: [
        { label: "Data Ingestion", sub: "TLE / satellite feeds + SGP4", color: "from-sky-500 to-indigo-500" },
        { label: "FastAPI + PostgreSQL", sub: "collision-risk + manoeuvre services", color: "from-emerald-500 to-teal-500" },
        { label: "ML Models", sub: "LightGBM · PyTorch · ONNX export", color: "from-violet-500 to-fuchsia-500" },
        { label: "NOAA Space Weather", sub: "monitoring + alert workflows", color: "from-amber-500 to-orange-500" },
        { label: "Three.js Frontend", sub: "3D orbits · Web Workers · SSE stream", color: "from-rose-500 to-pink-500" },
      ],
      features: [
        "Studied and documented satellite data ingestion and SGP4-based orbit propagation",
        "Traced collision-risk analysis and manoeuvre-detection pipelines powered by LightGBM/PyTorch (ONNX)",
        "Reviewed NOAA space-weather monitoring with risk recommendations and alert integrations",
        "Explored a Three.js 3D orbital visualization using Web Workers and SSE live event streaming",
        "Republished the MIT-licensed codebase as a clean, well-documented standalone repository",
      ],
      hardestBug: {
        title: "Making sense of a large, unfamiliar research codebase",
        body: "The hardest part wasn't a single bug but building an accurate mental model of a sprawling system spanning Python ML services and a TypeScript 3D frontend. I worked outside-in: followed one satellite from ingestion through SGP4 propagation, risk scoring and the SSE stream to its dot on the Three.js globe, writing the data flow down at each hop. That trace became the backbone of the documentation and surfaced where the ML inference (exported to ONNX) plugged into the live event stream.",
      },
      learnings: [
        "Add a reproducible dev environment (containerized services + seeded data) so the full pipeline runs with one command.",
        "Benchmark the ONNX inference path against the native PyTorch models to quantify the deployment trade-off.",
        "Write integration tests around the collision-risk scoring so future changes to the models stay verifiable.",
      ],
    },
  },
  {
    id: "viewvault",
    num: "04",
    title: "ViewVault – Full-Stack Entertainment Dashboard",
    tagline: "A fast movie-discovery platform with an AI-powered picks page.",
    description:
      "Full-stack movie discovery platform with a Node.js/Express API gateway that proxies TMDB — keeping the API token server-side and bypassing regional blocks — backed by Redis caching, plus an AI Picks page where Google Gemini turns a natural-language mood prompt into real recommendations. Normalized Redux Toolkit state with memoized selectors and infinite scroll delivered a 40% rendering improvement.",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&auto=format&fit=crop&q=70",
    technologies: [
      "React.js",
      "Redux Toolkit",
      "Node.js",
      "Express",
      "Redis",
      "Google Gemini",
      "Docker",
      "TMDB API",
    ],
    category: "Full-Stack",
    demoLink: "https://view-vault-beige.vercel.app",
    githubLink: "https://github.com/JiteshJain123/ViewVault",
    featured: true,
    accent: "from-rose-500 to-pink-500",
    caseStudy: {
      metrics: [
        { value: "40%", label: "Faster rendering" },
        { value: "AI", label: "Gemini picks" },
        { value: "∞", label: "Infinite scroll" },
      ],
      problem:
        "Browsing movies should feel instant, but calling TMDB straight from the client leaks the API token, breaks under regional blocks, and janks hard once you add filters and infinite scroll. I wanted smooth discovery that stays fast at scale — plus a way to find something to watch from a plain-English mood, not just filters.",
      architecture: [
        { label: "React UI", sub: "infinite scroll + AI Picks page", color: "from-rose-500 to-pink-500" },
        { label: "Redux Toolkit", sub: "normalized slices + memoized selectors", color: "from-violet-500 to-purple-500" },
        { label: "Node.js/Express Gateway", sub: "server-side TMDB proxy + Redis cache", color: "from-emerald-500 to-teal-500" },
        { label: "Google Gemini", sub: "mood prompt → recommendations", color: "from-amber-500 to-orange-500" },
      ],
      features: [
        "Node.js/Express API gateway that proxies TMDB, keeping the token server-side and bypassing regional blocks",
        "Redis caching layer in front of TMDB to cut latency and redundant upstream calls",
        "AI Picks page where Google Gemini converts a natural-language mood into real recommendations",
        "Normalized Redux Toolkit store with memoized selectors and infinite scroll — ~40% faster rendering",
        "Containerized end-to-end with Docker Compose",
      ],
      hardestBug: {
        title: "Every filter change re-rendered the entire grid",
        body: "Changing one filter caused the full card grid to re-render because selectors returned new array references each time. I normalized the store and introduced memoized selectors so unchanged cards kept their references, and moved derived filtering into the selector layer rather than the component body — cutting rendering time roughly 40%.",
      },
      learnings: [
        "Migrate data fetching to RTK Query for automatic caching and request dedup.",
        "Add list virtualization so only visible cards mount, regardless of list size.",
        "Persist filter state to the URL so a search is shareable and survives refresh.",
      ],
    },
  },
];

export const projectFilters = ["All", "AI", "Full-Stack", "Systems"];
