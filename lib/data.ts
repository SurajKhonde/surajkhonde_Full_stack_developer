// All portfolio content lives here.
// Edit this file to update any text on the site.

export const profile = {
  name: "Suraj Khonde",
  role: "Full-Stack Engineer",
  focus: "Backend-first",
  location: "Bangalore, India",
  yearsExperience: "3+",
  email: "surajrkhonde@gmail.com",
  phone: "+91 7348887772",
  github: "https://github.com/SurajKhonde",
  linkedin: "https://www.linkedin.com/in/surajrkhonde/",
  medium: "https://medium.com/@surajrkhonde",
  resumeUrl: "/resume.pdf",
  // The line that says who you actually are
  tagline:
    "I ship production Node.js / TypeScript systems end-to-end — schema design through CI/CD. I'm drawn to real problems with real users, not leaderboards.",
};

export const currentlyBuilding = {
  label: "Currently shipping",
  name: "పిlooopu",
  url: "https://pilooopu.shop",
  description:
    "A live WhatsApp bulk-invite platform for Indian weddings, school events, and small businesses — built solo, end-to-end.",
};

// ─────────────────────────── projects ───────────────────────────
export type Project = {
  slug: string;
  name: string;
  tagline: string;
  status: "live" | "review" | "open-source";
  statusLabel: string;
  tech: string[];
  wins: string[];
  links: { label: string; url: string }[];
  meta?: string;
};

export const featuredProjects: Project[] = [
  {
    slug: "pilooopu",
    name: "పిlooopu",
    tagline:
      "Bulk personalized WhatsApp invite platform — पిలుపు, the Telugu word for invitation. Built and run solo.",
    status: "live",
    statusLabel: "Live · pilooopu.shop",
    meta: "Solo · End-to-end · 2025–present",
    tech: [
      "Node.js",
      "TypeScript",
      "BullMQ",
      "Redis",
      "PostgreSQL",
      "Drizzle ORM",
      "Next.js",
      "Puppeteer",
      "WhatsApp Cloud API",
      "Razorpay",
      "Docker",
      "Nginx",
      "AES-256",
    ],
    wins: [
      "Designed a 3-stage queue pipeline (render → upload → finalize) across 7 BullMQ queues, checkpointed in Redis — a worker crash resumes from the last completed step, not the start.",
      "Encrypted every guest phone with AES-256-CBC + unique IV per record. Decrypted only inside the send worker; masked as +91*****1234 in every API response and log.",
      "Split retries into retryable vs non-retryable — bad data routes straight to a dead-letter queue instead of burning the 3-attempt budget.",
      "Reused a single Puppeteer browser across render jobs to produce 400×600 thumbnail + 800×1200 full card from one HTML pass.",
      "Redis-backed rate limiter with per-endpoint quotas (login 5/15min, signup 3/hr, event-create 20/hr) and standard X-RateLimit headers.",
      "Deployed as two Docker services (API + Worker) behind Nginx; graceful SIGTERM with 10s force-kill timeout.",
    ],
    links: [
      { label: "Live site", url: "https://pilooopu.shop" },
      {
        label: "GitHub",
        url: "https://github.com/SurajKhonde/whatsapp-invite-system",
      },
    ],
  },
  {
    slug: "chatgpt-exporter",
    name: "ChatGPT Exporter",
    tagline:
      "Chrome extension that exports any ChatGPT conversation to clean Markdown. Three fallback strategies so it never fails the user.",
    status: "review",
    statusLabel: "In Chrome Web Store review · Launching soon",
    meta: "Manifest V3 · Open-source · 2025",
    tech: [
      "Manifest V3",
      "Chrome APIs",
      "MutationObserver",
      "DOM Walker",
      "JavaScript",
    ],
    wins: [
      "Primary path: calls ChatGPT's internal /backend-api/conversation/{id} with the user's auth token — one shot, complete history, no scrolling.",
      "Fallback path: MutationObserver auto-captures messages live while the user scrolls; dedup keyed on stable data-message-id UUIDs, so jumping around mid-capture is safe.",
      "Last-resort path: snapshot whatever is currently in the DOM — useful for shared / read-only chat URLs.",
      "Custom DOM-to-Markdown walker preserves code blocks with language detection, headers, bold/italic, links, and lists.",
      "Popup state persists across closes via page localStorage; status indicators, animated counter, keyboard shortcuts (1/2/3).",
    ],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/SurajKhonde/chatgpt-exporter",
      },
    ],
  },
  {
  slug: "dawa-saathi",
  name: "Dawa Saathi",
  tagline:
    "AI-powered Telegram medicine awareness bot that reads medicine strips using Claude Vision and explains them in simple human language.",
  status: "live",
  statusLabel: "Live · Telegram Bot",
  meta: "AI Vision · Safety-first · 2026",
  tech: [
    "Node.js",
    "TypeScript",
    "Telegram Bot API",
    "Claude Vision",
    "Redis",
    "PostgreSQL",
    "Docker",
    "Anthropic SDK",
    "Pino",
    "Zod",
    "Express",
  ],
  wins: [
    "Built a 2-stage AI pipeline (read → explain) so the system never guesses and explains in a single unsafe step.",
    "Used Claude Vision instead of traditional OCR to accurately read real Indian medicine strips with reflective packaging and noisy text.",
    "Implemented a confidence gate (0.75 threshold) — low-confidence medicine reads are rejected and users are asked for a clearer image instead of risking hallucinated medicine names.",
    "Purpose-aware flow: after reading the medicine, the bot asks why the user is taking it and tailors the awareness response to reduce unnecessary panic.",
    "Two-tier caching system (Redis → Postgres) keyed by medicine + purpose to avoid repeated AI calls and reduce operational cost.",
    "Safety-first architecture with disclaimer enforcement, no diagnosis/prescription logic, Redis-based daily rate limits, and graceful fallback handling.",
  ],
  links: [
    {
      label: "Telegram Bot",
      url: "https://t.me/dawasaathi_bot",
    },
    {
      label: "GitHub",
      url: "https://github.com/SurajKhonde/Dawa_saathi_mediAssist",
    },
  ],
},
  {
    slug: "nexus",
    name: "Nexus",
    tagline:
      "Real-time social platform backend designed for high concurrency — cache-first writes, durable queue underneath.",
    status: "open-source",
    statusLabel: "Open-source",
    meta: "Backend systems · 2024",
    tech: [
      "Node.js",
      "TypeScript",
      "Redis",
      "BullMQ",
      "Socket.IO",
      "MongoDB",
      "Docker",
      "PM2",
    ],
    wins: [
      "Cache-first writes: UI updates from Redis immediately while a worker queue handles the durable write — perceived latency drops without sacrificing correctness.",
      "Horizontally scaled real-time events with Redis pub/sub + Socket.IO adapter; consistent broadcast across instances behind a load balancer.",
      "Production hardening: structured logging (Pino), config validation, central async error handler, graceful shutdown, PM2 clustering.",
      "Durable background pipeline with retries and exponential backoff for every external call.",
    ],
    links: [
      { label: "GitHub", url: "https://github.com/SurajKhonde" },
    ],
  },
];

export const clientWork: Project[] = [
  {
    slug: "dyntech",
    name: "Dyntech",
    tagline:
      "Trading platform for crypto and other assets — secure flows, real-time market data.",
    status: "live",
    statusLabel: "Client work · Live",
    tech: ["React", "Node.js", "WebSockets", "MongoDB"],
    wins: [],
    links: [{ label: "Visit", url: "https://dynamic.dyntech.io/" }],
  },
  {
    slug: "mahadefi",
    name: "Mahadefi",
    tagline:
      "Staking platform with automated contract-based flow for blockchain transactions.",
    status: "live",
    statusLabel: "Client work · Live",
    tech: ["React", "Node.js", "Web3"],
    wins: [],
    links: [{ label: "Visit", url: "http://www.mahadefi.com/" }],
  },
];

// ─────────────────────────── experience ───────────────────────────
export type Experience = {
  role: string;
  company: string;
  context: string;
  location: string;
  dates: string;
  wins: string[];
};

export const experience: Experience[] = [
  {
    role: "Software Engineer",
    company: "Advento Technologies",
    context: "Banking virtual-assistant platform",
    location: "Hyderabad",
    dates: "Sep 2025 — Jan 2026",
    wins: [
      "Built WebSocket-based bot-to-agent escalation flow handling 1000+ concurrent sessions; handoff latency down ~25%.",
      "Moved file uploads to presigned S3 URLs so binaries skip the API entirely — server CPU down ~40%, upload time ~20%.",
      "Rewrote slow report queries with explicit joins and composite indexes; disk I/O down ~35%.",
    ],
  },
  {
    role: "Full-Stack Engineer",
    company: "Technoloader Pvt Ltd",
    context: "Real-time trading platform",
    location: "Jaipur",
    dates: "May 2024 — Jul 2025",
    wins: [
      "Streamed filtered Binance market data over Socket.IO with Redis pub/sub fan-out — each session only receives the symbols it subscribed to.",
      "Restructured the Binance WebSocket consumer into a batched event pipeline; WebSocket-process CPU down ~30% at the same per-tick freshness.",
      "Sustained 10K+ events/min across live updates, webhook ingestion, and reporting under concurrent load.",
      "Hardened webhook ingestion with idempotency checks and a buffered queue — no dropped events on upstream burst traffic.",
    ],
  },
  {
    role: "Full-Stack Engineer",
    company: "Avisirah Technologies",
    context: "Real-time social platform",
    location: "Hyderabad",
    dates: "Mar 2022 — Feb 2024",
    wins: [
      "Built feed and messaging APIs on Node/Express + MongoDB with Redis as read-cache for hot timelines.",
      "Implemented JWT access/refresh auth with HttpOnly cookies and RBAC across admin / user / moderator routes.",
      "Extracted shared middleware (auth, validation, pagination, error formatting) into a reusable layer used across every module.",
      "Cached high-read endpoints in Redis with TTL invalidation; p50 response time down ~20%.",
    ],
  },
];

// ─────────────────────────── skills ───────────────────────────
export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript"],
  },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Redux Toolkit (RTK Query)", "Tailwind CSS"],
  },
  {
    group: "Backend",
    items: [
      "Node.js",
      "Express",
      "REST",
      "WebSockets / Socket.IO",
      "BullMQ",
      "RabbitMQ",
      "JWT",
      "RBAC",
    ],
  },
  {
    group: "Databases",
    items: [
      "PostgreSQL (Drizzle ORM)",
      "MongoDB",
      "MySQL",
      "Redis",
      "Firebase Firestore",
    ],
  },
  {
    group: "Infra & DevOps",
    items: [
      "AWS (EC2, S3)",
      "Docker",
      "Nginx",
      "PM2",
      "CircleCI (CI/CD)",
      "Swagger / OpenAPI",
    ],
  },
  {
    group: "Tools",
    items: [
      "Cloudinary",
      "Puppeteer",
      "Razorpay",
      "Firebase (Auth, FCM)",
      "Pino",
    ],
  },
];

// ─────────────────────────── writing ───────────────────────────
export const writing = {
  intro:
    "Notes from production. Mostly the boring stuff that actually keeps systems up.",
  posts: [
    {
      title:
        "Basics are boring, but they save lives in interviews",
      url: "https://medium.com/@surajrkhonde/basics-are-boring-but-they-save-lives-in-interviews-a12ce1c67a64",
      excerpt:
        "Why fundamentals beat memorised system-design diagrams when an interviewer goes off-script.",
      tag: "Interview prep",
    },
  ],
  profileUrl: "https://medium.com/@surajrkhonde",
};
