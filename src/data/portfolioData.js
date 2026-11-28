/* =============================================
   PORTFOLIO DATA — EDIT YOUR INFO HERE
   All personal content is centralized in this
   file. Update values below to personalize
   your portfolio.

   Project copy must stay factual: describe only
   what is shipped, and mark anything else as
   concept / in development.
   ============================================= */

export const personalInfo = {
  name: 'Aayush Kumar',
  initials: 'AK',
  role: 'Full Stack Software Engineer',
  email: 'aayushkumar3238@gmail.com',
  phone: '+91-9891157420',
  location: 'India',
  resumePath: '/resume.pdf',
  github: 'https://github.com/Aayush3238',
  githubUsername: 'Aayush3238',
  leetcode: 'https://leetcode.com/u/kumar_aayussh/',
  leetcodeUsername: 'kumar_aayussh',
  linkedin: 'https://www.linkedin.com/in/aayush-kumar-0b17a1316/',
  twitter: '',
};

export const heroHeadline = {
  line1: 'I build full-stack products.',
  line2: 'Then add AI where it helps.',
};

export const heroIntro = `Full stack engineer focused on clean architecture, fast interfaces, and systems that hold up under real usage. Currently exploring how LLMs and agents fit into everyday developer tools.`;

export const projects = [
  {
    slug: 'eventrelay',
    title: 'EventRelay',
    kicker: 'Flagship — in design',
    tagline:
      'Reliable webhook delivery infrastructure: at-least-once event delivery with a PostgreSQL transactional outbox, signed requests, retries and replay.',
    status: 'In development',
    year: '2026',
    featured: true,
    theme: 'dark',
    visual: 'relay',
    problem:
      'Webhook delivery looks simple until it isn’t: receivers go down, workers crash mid-request, and a Redis outage silently drops jobs. Naive implementations lose events — or duplicate them without anyone noticing.',
    approach:
      'Designed around one rule: PostgreSQL is the source of truth, Redis only schedules work. Ingest writes the event, one delivery per subscribed endpoint and an outbox row in a single transaction. A dispatcher publishes due rows to BullMQ, and workers claim deliveries behind an expiring lease, sign each payload with HMAC-SHA256 and record every attempt.',
    outcome:
      'Architecture plan complete and reviewed end to end — idempotent ingest, jittered backoff, dead-lettering, crash recovery, SSRF-safe endpoints and manual replay. Implementation starts at milestone M0; no running system, metrics or benchmarks yet.',
    notes: [
      'Every retry, replay and recovery inserts a new outbox row in the same transaction, so a wiped Redis queue can always be rebuilt from Postgres alone.',
      'Attempt rows are append-only history: written only while in progress, and a stale worker that lost its lease cannot overwrite them.',
      'Receivers dedupe on X-EventRelay-Delivery-Id — at-least-once by design, exactly-once is never promised.',
    ],
    features: [
      { text: 'Single-transaction ingest with Idempotency-Key dedupe across producers', status: 'planned' },
      { text: 'Transactional outbox dispatcher with SKIP LOCKED claiming and lease-guarded workers', status: 'planned' },
      { text: 'HMAC-SHA256 signed delivery with exponential backoff, jitter and dead-lettering', status: 'planned' },
      { text: 'SSRF-safe endpoint validation with a pinned DNS lookup at delivery time', status: 'planned' },
      { text: 'React dashboard for events, delivery attempts, manual replay, API keys and stats', status: 'planned' },
    ],
    tech: ['Node.js', 'Express', 'PostgreSQL', 'Redis', 'BullMQ', 'React', 'Docker'],
    github: '',
    live: '',
  },
  {
    slug: 'devpilot',
    title: 'DevPilot',
    kicker: 'Priority build',
    tagline:
      'AI development workspace for repository understanding and coding-solution improvement.',
    status: 'In development',
    year: '2026',
    featured: true,
    theme: 'dark',
    visual: 'repo',
    problem:
      'Context in a large repository is spread across files, history and conventions. Rebuilding that context by hand is the slow part of making a change.',
    approach:
      'DevPilot is being designed as a workspace that maps a repository, retrieves the parts a task actually touches, and keeps them beside the code being edited. Architecture and model choices are still open — nothing below is shipped yet.',
    outcome: 'In development. No production usage, metrics or benchmarks to report yet.',
    notes: [
      'Positioning and scope come from the product brief; every capability listed here is a design target, not a released feature.',
      'No public repository or live demo yet — links are added once the first working build exists.',
    ],
    features: [
      { text: 'Repository map — browse a codebase as a connected structure', status: 'planned' },
      { text: 'Context retrieval — surface the files a task actually touches', status: 'planned' },
      { text: 'Solution review — check a proposed change against existing conventions', status: 'planned' },
    ],
    tech: [],
    github: '',
    live: '',
  },
  {
    slug: 'homehive',
    title: 'HomeHive',
    tagline:
      'A secure property marketplace built around real-time communication, role-based workflows, and a smooth experience for buyers, owners, and admins.',
    status: 'Live',
    year: '2025',
    featured: false,
    theme: 'light',
    visual: 'marketplace',
    problem:
      'Property platforms need strong trust, fast communication, and role-aware workflows across different user types.',
    approach:
      'Created a full marketplace experience with encrypted chat, location-aware search, and streamlined request flows.',
    outcome:
      'Deployed production marketplace handling real-time messaging, media pipelines, and geospatial search.',
    notes: [
      'Session state lives in a custom store so authentication survives reconnects.',
      'Media is processed once on upload and served as responsive variants.',
    ],
    features: [
      {
        text: 'Encrypted real-time messaging using Socket.IO with RSA-OAEP encryption',
        status: 'working',
      },
      {
        text: 'Cloud media pipeline using Cloudinary with compression and responsive srcset generation',
        status: 'working',
      },
      {
        text: 'Custom session store, geospatial search and buy-request workflows with PostgreSQL and Prisma',
        status: 'working',
      },
    ],
    tech: ['Node.js', 'Express.js', 'PostgreSQL', 'Prisma', 'Socket.IO', 'Cloudinary'],
    github: 'https://github.com/Aayush3238/homehive',
    live: 'https://homehive-w3xm.onrender.com/',
  },
  {
    slug: 'pixelflow',
    title: 'PixelFlow',
    tagline:
      'A performance-focused image delivery platform that makes media-heavy apps feel faster through smart resizing, format negotiation, and on-demand transformations.',
    status: 'Live',
    year: '2025',
    featured: false,
    theme: 'light',
    visual: 'media',
    problem: 'Media-heavy products need fast delivery without sacrificing quality or developer control.',
    approach:
      'Built a high-throughput image pipeline that improves delivery efficiency and simplifies content handling for scale.',
    outcome: 'Production image platform with authenticated APIs and a full management dashboard.',
    notes: [
      'Variants are generated once and reused — the hot path is a cache lookup.',
      'Three authentication layers: session JWT, Google OAuth and scoped API keys.',
    ],
    features: [
      {
        text: 'Delivery pipeline with Sharp, Redis and object storage for optimized image variants',
        status: 'working',
      },
      {
        text: 'REST APIs with JWT, Google OAuth 2.0, API keys, rate limiting and input validation',
        status: 'working',
      },
      {
        text: 'React dashboard with batch uploads, analytics, folders, search and upload progress',
        status: 'working',
      },
    ],
    tech: ['React.js', 'Express.js', 'Redis', 'Sharp'],
    github: 'https://github.com/Aayush3238/pixelflow',
    live: 'https://pixel-flow-ashy.vercel.app/dashboard',
  },
  {
    slug: 'aicsvimporter',
    title: 'AiCSVImporter',
    tagline:
      'AI-powered CSV importer that maps messy lead spreadsheets into a fixed CRM schema using Gemini structured output.',
    status: 'Built',
    year: '2026',
    featured: false,
    theme: 'light',
    visual: 'csv',
    problem:
      'Leads arrive as arbitrary CSV columns that never match the CRM schema, and manual cleanup does not scale.',
    approach:
      'The browser previews and validates the file locally, then an Express backend splits rows into batches and asks Gemini for JSON against an explicit schema — validating and sanitising every response, and skipping rows it cannot map instead of guessing.',
    outcome:
      'Feature-complete, stateless import flow: batched processing, imported/skipped reporting, and CSV plus Excel export. No database, auth or background jobs.',
    notes: [
      'Prompt contract is explicit: do not invent values, keep the original row index, skip only rows with neither email nor mobile.',
      'Shared constants keep frontend and backend agreed on the same CRM fields and enums.',
    ],
    features: [
      { text: 'Local preview and validation before any backend call', status: 'working' },
      { text: 'Batched Gemini mapping with retry, validation and sanitisation', status: 'working' },
      { text: 'Imported/skipped report with CSV and Excel download', status: 'working' },
    ],
    tech: ['Next.js', 'Node.js', 'Express.js', 'Tailwind CSS', 'Gemini API', 'Papa Parse'],
    github: 'https://github.com/Aayush3238/AiCSVImporter',
    live: '',
  },
];

export const experience = [
  {
    type: 'work',
    title: 'Software Developer Intern',
    company: 'Nexera',
    date: 'Feb 2026 – Present',
    location: 'Remote',
    description:
      'Contributing to the development of a scalable full-stack learning platform using React.js, Next.js, Node.js, Express.js, and PostgreSQL.',
    bullets: [
      'Implemented secure Google OAuth authentication and session management for seamless user login and access control.',
      'Developed backend APIs and frontend workflows for the course doubt management system, enabling efficient student-mentor interaction.',
      'Integrated Redis to implement a real-time course like counter, improving responsiveness and reducing repeated database operations.',
      'Built responsive UI components and developed admin functionalities for managing platform content and user operations.',
    ],
  },
];

export const education = [
  {
    degree: 'B.Tech in Computer Science Engineering',
    school: 'Maharaja Agrasen Institute of Technology',
    date: 'Expected Graduation: 2028',
    detail: 'Current CGPA: 8.28/10',
  },
];

export const skillGroups = [
  {
    id: 'languages',
    title: 'Languages & fundamentals',
    items: ['C++', 'JavaScript', 'Python', 'SQL', 'Data Structures & Algorithms', 'OOP', 'DBMS'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    items: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive UI'],
  },
  {
    id: 'backend',
    title: 'Backend & data',
    items: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'JWT Auth',
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'Prisma',
      'Socket.IO',
    ],
  },
  {
    id: 'ai',
    title: 'AI integration',
    note: 'Growing area — shipped in production features, and the focus of my current systems work.',
    items: [
      'OpenAI API',
      'Gemini API',
      'Structured LLM output',
      'Agentic workflows (exploring)',
      'Retrieval over codebases (exploring)',
    ],
  },
];

export const principles = [
  {
    title: 'Backend clarity first',
    desc: 'Strong systems begin with clean data handling, reliable contracts, and predictable behavior.',
  },
  {
    title: 'Keep the experience smooth',
    desc: 'A polished interface is only valuable when the underlying flow is fast, resilient, and intuitive.',
  },
  {
    title: 'Ship with purpose',
    desc: 'Features should solve real friction and improve the user journey, not add surface-level complexity.',
  },
  {
    title: 'Measure, then optimize',
    desc: 'Profiling beats guesswork. I find the actual bottleneck before touching performance.',
  },
];

export const socials = [
  { label: 'GitHub', url: personalInfo.github, key: 'github' },
  { label: 'LinkedIn', url: personalInfo.linkedin, key: 'linkedin' },
  { label: 'LeetCode', url: personalInfo.leetcode, key: 'leetcode' },
];
