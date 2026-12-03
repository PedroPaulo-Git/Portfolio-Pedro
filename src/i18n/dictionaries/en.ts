import type { Dictionary } from "./pt";

const en: Dictionary = {
  meta: {
    title: "Pedro Paulo | Full Stack Developer (Node.js, NestJS, React)",
    description:
      "Back-end-focused Full Stack Developer: Node.js, NestJS, TypeScript, event-driven architecture on Google Cloud, and React/Next.js front ends.",
    ogTagline: "Event-driven back end · Node.js · NestJS · GCP · React",
  },
  topbar: {
    copy: "Copy",
    copied: "Copied",
    cv: "CV",
    cvPt: "Currículo em português",
    cvEn: "Resume in English",
    language: "Language",
    theme: "Theme",
    light: "Light",
    dark: "Dark",
  },
  hero: {
    hello: "Hi, I'm Pedro 👋",
    status: "Currently at PASS · open to offers",
    lines: ["Back ends that scale,", "products that", "just work."],
    description:
      "Back-end-focused Full Stack Developer. I build the booking and ticketing engine of a corporate travel SaaS: NestJS APIs, events on Google Cloud, and airline and payment integrations.",
    contact: "Get in touch",
    projects: "See projects",
  },
  marqueeLabel: "Technologies I use every day",
  experience: {
    statement: "Booking, payment and integration systems for people who travel for work",
    pill: "Experience",
    current: "Current",
    jobs: [
      {
        role: "Full Stack Developer",
        company: "PASS",
        context: "International Travel Tech startup · B2B and B2C · Remote",
        period: "12/2025 – Present",
        highlights: [
          "Full sale lifecycle in NestJS + Prisma: booking, ticketing, reconciliation, cancellation, e-ticket voiding, flight rebooking and post-sale ancillaries.",
          "Event-driven architecture on Google Cloud Pub/Sub, with one worker per supplier, callbacks, idempotency, retries and a dead-letter queue.",
          "Integrations with Azul, Travelfusion (including certification), Rextur, Wooba, Hotelbeds, Quero Passagem, the Cielo gateway and the Benner platform via M2M.",
          "Approval workflow engine with levels, parallel branches, substitute approvers and server-side travel policy.",
          "Multi-tenancy with isolated databases per client and secrets in Cloud KMS and Secret Manager. Rebuilt the v2 API using DDD.",
          "React/Next.js front end: role-based screens, PDF vouchers, cost center allocation and an AI assistant on the travel map.",
        ],
        tags: ["NestJS", "Prisma", "MySQL", "Pub/Sub", "Cloud Run", "Next.js", "TanStack Query", "Zustand"],
      },
      {
        role: "Full Stack Developer",
        company: "SoftMakers",
        context: "Software house · clients QCA Law Firm and HSBS · Remote",
        period: "09/2024 – 10/2025",
        highlights: [
          "Technical lead on an end-to-end legal RPA pipeline: scraping, n8n with LLMs, PDF generation and automatic filing with the courts.",
          "Found and fixed a critical 2FA bypass in NextAuth and rebuilt the login flow to require server-side token validation.",
        ],
        tags: ["Node.js", "n8n", "LLMs", "RPA", "NextAuth", "Docker"],
      },
    ],
  },
  architecture: {
    eyebrow: "Case study",
    title: "Event-driven",
    titleSoft: "flight ticketing",
    description:
      "How a sale goes from the front end to a ticket issued by the supplier, without the API blocking while the airline responds.",
    lanes: {
      client: { title: "Front end", items: ["Next.js + BFF", "Role-based screens"] },
      api: { title: "Booking API", items: ["NestJS · Cloud Run", "Multi-tenant MySQL", "Cloud Storage"] },
      bus: { title: "Google Cloud Pub/Sub", items: ["BOOKING/CREATE", "BOOKING/ISSUE", "PAY", "Dead-letter queue"] },
      workers: { title: "One worker per supplier", items: ["Flights", "Hotels", "Car rental", "Bus", "Payments"] },
      suppliers: {
        title: "Suppliers",
        items: ["Azul", "Travelfusion", "Rextur", "Wooba", "Hotelbeds", "Quero Passagem", "Cielo"],
      },
    },
    callback: "worker callback → PATCH /issue · /callback · /reconcile",
    stepsTitle: "The flow, step by step",
    steps: [
      "The API stores the sale in the client's (tenant's) database and a snapshot in the bucket.",
      "It publishes BOOKING/CREATE and PAY to Pub/Sub and responds immediately.",
      "The supplier's worker resolves the tenant's credential and places the booking.",
      "The locator comes back to the API through a callback, which unlocks ticketing.",
      "Ticketing follows the same path via BOOKING/ISSUE and is reconciled with the real ticket.",
      "Anything that still fails after retries goes to the dead-letter queue without blocking the sale.",
    ],
    takeaways: [
      { title: "Decoupling", text: "Each supplier is an independent worker. A slow supplier never takes the others down." },
      { title: "Idempotency", text: "Events can arrive more than once, and reprocessing never issues a ticket twice." },
      { title: "Multi-tenant", text: "The tenant travels with the event, and the worker resolves each client's credential and environment." },
    ],
  },
  about: {
    eyebrow: "About me",
    title: "My journey",
    paragraphs: [
      "I started in tech in 2021 with a degree in Systems Analysis and Development. JavaScript and React were my foundation, and since then I've moved down the stack to the back end, which is where I most enjoy working.",
      "Today I look after the core of a corporate travel platform: NestJS APIs, messaging on Google Cloud, airline and payment integrations, and the Next.js front end. Before that, I worked on application security and on automation with RPA, n8n and LLMs.",
    ],
    highlights: [
      { title: "Back end:", text: "NestJS and Node.js APIs, event-driven architecture, multi-tenancy and DDD." },
      { title: "Front end:", text: "React and Next.js with TanStack Query, Zustand, i18n and a focus on performance." },
      { title: "Cloud:", text: "Google Cloud (Pub/Sub, Cloud Run, KMS), AWS EC2, Docker and CI/CD." },
    ],
    tiles: [
      { value: "1,100+", label: "Commits in 2026", icon: "gitcommit" },
      { value: "800+", label: "Pull requests", icon: "programming" },
      { value: "240", label: "Test files", icon: "success" },
      { value: "8", label: "Integrations", icon: "api" },
    ],
  },
  projects: {
    title: "Selected",
    titleSoft: "Works",
    description: "A selection of the most relevant projects, from full SaaS products to conversion-focused landing pages.",
    live: "Live",
    code: "Code",
    showMore: "Show more projects",
    showLess: "Show less",
    featured: [
      {
        slug: "nous",
        name: "Nous",
        kind: "Productivity SaaS",
        date: "April 2026",
        description:
          "Monorepo with notes, to-dos, flashcards and a password vault encrypted in the browser (AES-256 + PBKDF2). It has JWT auth, a freemium model, an admin panel and i18n.",
        tags: ["Next.js 15", "Fastify", "PostgreSQL", "Zod", "AES-256"],
        github: "https://github.com/PedroPaulo-Git/Nous",
      },
      {
        slug: "pass-fleet",
        name: "Fleet Management",
        kind: "Technical challenge · SaaS",
        date: "December 2025",
        description:
          "Full-stack fleet platform: vehicles, fueling, incidents, document alerts and file uploads to MinIO. Runs on Docker Compose with automated migrations.",
        tags: ["Fastify", "Next.js 15", "Prisma", "PostgreSQL", "Docker"],
        href: "https://pass-desafiotecnico.vercel.app",
        github: "https://github.com/PedroPaulo-Git/pass_desafiotecnico",
        image: "/projects/pass-fleet.webp",
      },
      {
        slug: "brasil-barbearias",
        name: "BrasilBarbearias",
        kind: "Scheduling SaaS",
        date: "July 2025",
        description:
          "Supports many barbershops, each with its own public page, real-time availability, services with price and duration, and recurring time blocks.",
        tags: ["Next.js", "Prisma", "PostgreSQL", "NextAuth"],
        github: "https://github.com/PedroPaulo-Git/brasilbarbearias",
        image: "/projects/brasil-barbearias.webp",
      },
      {
        slug: "restaurant",
        name: "Restaurant Platform",
        kind: "Ordering system",
        date: "June 2024",
        description: "Restaurant management with Stripe payments, JWT authentication and an admin dashboard.",
        tags: ["React", "Node.js", "Express", "Prisma", "Stripe"],
        href: "https://ideal-restaurante.vercel.app/",
        github: "https://github.com/PedroPaulo-Git/IdealRestaurante",
        image: "/projects/restaurant.webp",
      },
    ],
    more: [
      { name: "Vehicle Manager (EPTA)", kind: "Technical challenge", date: "July 2025", github: "https://github.com/PedroPaulo-Git/teste-epta-fullstack", image: "/projects/epta.webp" },
      { name: "PortSoftware", kind: "Company website", date: "April 2025", href: "https://www.portsoftware.com.br/", image: "/projects/portsoftware.webp" },
      { name: "Catalano Motos", kind: "Landing page · Honda dealer", date: "March 2025", href: "https://www.catalanomotos.com.br", image: "/projects/catalano.webp" },
      { name: "Grill Burgueria", kind: "Website with Mercado Pago", date: "March 2025", href: "https://ifoodgrillburguer.com/", image: "/projects/grill.webp" },
      { name: "31Hamburgueria", kind: "Landing page · Vue.js", date: "December 2024", href: "https://31hamburgueria.vercel.app/", image: "/projects/31hamburgueria.webp" },
      { name: "Dontorrir", kind: "Landing page · dental clinic", date: "December 2024", href: "https://dontorrir.vercel.app/", image: "/projects/dontorrir.webp" },
      { name: "PsicoCasal", kind: "Landing page · psychology", date: "November 2024", href: "https://psicocasal.vercel.app/", image: "/projects/psicologia.webp" },
      { name: "Pet Management", kind: "Hiring challenge", date: "March 2024", github: "https://github.com/PedroPaulo-Git/desafio-junior-1", image: "/projects/pet-system.webp" },
      { name: "MoviesRating", kind: "Personal project", date: "January 2023", href: "https://pedropaulo-git.github.io/MoviesRating/", image: "/projects/movies.webp" },
    ],
  },
  stack: {
    pill: "Stack",
    groups: [
      { title: "Back end", items: ["Node.js", "NestJS", "TypeScript", "Express", "Fastify", "REST", "DDD", "Swagger/OpenAPI"] },
      { title: "Cloud & DevOps", items: ["GCP", "Pub/Sub", "Cloud Run", "Cloud Build", "KMS", "Secret Manager", "AWS EC2", "Docker", "CI/CD"] },
      { title: "Data", items: ["MySQL", "PostgreSQL", "Prisma ORM", "Multi-tenancy"] },
      { title: "Front end", items: ["React", "Next.js", "Tailwind CSS", "TanStack Query", "Zustand", "Zod", "i18n"] },
      { title: "Security & payments", items: ["JWT", "OAuth 2.0 / OIDC", "M2M", "MFA/2FA", "3D Secure", "Cielo", "Stripe", "Mercado Pago"] },
      { title: "AI & automation", items: ["Vercel AI SDK", "OpenAI API", "LLMs", "n8n", "RPA", "Claude Code", "Jest"] },
    ],
  },
  contact: {
    lines: ["Tell me about", "your next role", "or project"],
    description: "Open to remote roles in Brazil and abroad, focused on back-end work and SaaS products.",
    email: "Email",
    whatsapp: "WhatsApp",
    whatsappMessage: "Hi Pedro! I saw your portfolio and would like to talk.",
  },
  footer: {
    rights: "All rights reserved.",
  },
};

export default en;
