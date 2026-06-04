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
    "I build and ship production Node.js / TypeScript systems end-to-end — from schema design through CI/CD. What pulls me in is solving real problems for real people.",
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
    status: "live",
    statusLabel: "Live · Chrome Web Store",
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
      {label:"Live",
        url:"https://chromewebstore.google.com/detail/pmkhjmgnkohjdgninjfkdcegfkmnkfca?utm_source=item-share-cb"
      },{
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
    company: "Kore.ai (via Advento Technologies)",
    context: "Conversational-AI assistant for banking — home-loan & credit-card support",
    location: "Hyderabad",
    dates: "Sep 2025 — Jan 2026",
    wins: [
      "Worked on the team behind an LLM support assistant that answers banking queries — home loans, credit cards, interest rates, loan tenure — using RAG over product docs to deflect routine questions from human agents.",
      "Built the bot-to-agent handoff over WebSocket with a Redis-backed queue, so a session escalates to a live agent when user intent is high or model confidence is low, instead of guessing.",
      "Added a confidence gate with grounded, doc-only prompting so the assistant routes uncertain answers to a human rather than risk a wrong reply.",
      "Built a Claude vision agent for the WhatsApp channel that reads uploaded bills (image or PDF), extracts the amounts into the accounting (Tally) workflow, and asks the user to resend when the image is unclear.",
    ],
  },
  {
    role: "Full-Stack Engineer",
    company: "Technoloader Pvt Ltd",
    context: "Real-time trading platform",
    location: "Jaipur",
    dates: "May 2024 — Jul 2025",
    wins: [
      "Re-architected the live-price feed from a 1-second MySQL poll to an event-driven Redis publisher/subscriber model — filtered Binance ticks land in Redis and fan out to subscribed Socket.IO clients, cutting price-delivery delay from up to ~1s to near real-time.",
      "Took live prices off the database hot path — stored only the latest value per coin in Redis and snapshotted to MySQL on an interval instead of writing every tick, removing continuous per-tick writes and per-second polling reads.",
      "Cut infrastructure cost ~40% by serving real-time data over Redis pub/sub instead of a heavier message-broker setup (e.g. Kafka) and removing the bulk of recurring database calls — sized deliberately for the platform's ~100–500 active users.",
      "Moved signup email verification off the request–response cycle into a Redis-backed async job — the API enqueues and responds immediately instead of blocking on the email send, cutting signup response time from ~1–2s to under ~100ms.",
      "Restructured the app into a modular monolith — an API server for admin/client requests and background jobs, plus a dedicated socket server holding the single Binance connection — filtering to the ~20 most-traded coins and exposing a Redis \"market-live\" flag so clients always knew prices were fresh.",
    ],
  },
  {
    role: "Full-Stack Engineer",
    company: "Avisirah Technologies",
    context: "Real-time social platform",
    location: "Hyderabad",
    dates: "Mar 2022 — May 2024",
    wins: [
      "Built feed and messaging APIs on Node/Express + MongoDB with Redis as read-cache for hot timelines.",
      "Implemented JWT access/refresh auth with HttpOnly cookies and RBAC across admin / user / moderator routes.",
      "Extracted shared middleware (auth, validation, pagination, error formatting) into a reusable layer used across every module.",
      "Cached high-read endpoints in Redis with TTL invalidation; p50 response time down ~20%.",
      "Delivered real-time chat, presence, and read receipts over Socket.IO with Redis-backed fan-out across instances.",
    ],
  },
  {
    role: "Financial Advisor",
    company: "Aditya Birla Capital",
    context: "Financial advisory — pivoted to software engineering in 2022",
    location: "India",
    dates: "2019 — Feb 2022",
    wins: [],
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
