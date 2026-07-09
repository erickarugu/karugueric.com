export const profile = {
  name: "Eric Karugu",
  role: "Fullstack Engineer & System Architect",
  location: "Nairobi, Kenya",
  email: "erickaruguh@gmail.com",
  github: "https://github.com/erickarugu",
  linkedin: "https://www.linkedin.com/in/eric-karugu",
  twitter: "https://x.com/karugu_eric",
  resumeUrl: "/Eric-Karugu-Resume.pdf",
};

export const about = {
  paragraphs: [
    "I studied Physics and Computer Science at Multimedia University of Kenya, which is really just a roundabout way of saying I've always liked figuring out how things work underneath. That curiosity turned into a career building software: 5+ years now, most of it spent on systems where getting it wrong costs someone real money.",
    "For three years I was Co-Founder and CTO of Fleetsimplify, a mobility startup in Nairobi backed by Google for Startups, Toyota Tsusho's Mobility 54, and Alchemist Accelerator. I led a small engineering team, ran our infrastructure on GCP and Kubernetes, and once migrated 10,000+ user wallets to a new payment provider with zero downtime, live, while the company kept running on top of it. Along the way, the systems I built processed over $3M and served 12,000+ users at 99.9% uptime.",
    "These days I train AI coding agents at Turing (top 1% of their global developer network) and build my own products on the side, the three below among them. Still the same habit: pull something apart until I understand it, then build it better.",
  ],
};

export const highlights = [
  "$3M+ processed",
  "10K+ wallets migrated, zero downtime",
  "12K+ users served",
  "Top 1% globally at Turing",
];

export type Project = {
  slug: string;
  name: string;
  kicker: string;
  description: string;
  stack: string[];
  links: { label: string; href: string }[];
  accent: string;
};

export const featuredProjects: Project[] = [
  {
    slug: "instadriver",
    name: "Instadriver",
    kicker: "Fleetsimplify",
    description:
      "I spent three years as Co-Founder and CTO of Fleetsimplify (backed by Google for Startups, Toyota Tsusho's Mobility 54, and Alchemist Accelerator), and Instadriver is the product I'm proudest of. It's a marketplace connecting professional drivers with fleet and vehicle owners across Kenya's gig economy: drivers build a verified profile and get hired, owners get a partner app with real-time earnings, vehicle tracking, and maintenance visibility. I architected the whole thing, from the mobile apps down to the infrastructure underneath. It's live on iOS and Android today, still running.",
    stack: ["React Native", "NestJS", "PostgreSQL", "GCP", "Kubernetes"],
    links: [
      { label: "instadriver.co", href: "https://instadriver.co" },
      { label: "fleetsimplify.com", href: "https://fleetsimplify.com" },
    ],
    accent: "#ff8a3d",
  },
  {
    slug: "wordweave",
    name: "WordWeave",
    kicker: "Solo project",
    description:
      "WordWeave is mine end to end: product, design, and code. It rewrites AI-generated text so it reads like a person wrote it, which turned out to be a much harder problem than it sounds. I designed it, built it on Next.js, and shipped it solo.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    links: [{ label: "wordweav.com", href: "https://wordweav.com" }],
    accent: "#baff3d",
  },
  {
    slug: "fuelkenya",
    name: "FuelKenya",
    kicker: "Solo project",
    description:
      "Fuel prices in Kenya are set monthly by a regulator and published as a PDF nobody wants to read. FuelKenya turns that into something usable: live pump prices for petrol, diesel, and kerosene across 224 towns, price history, a countdown to the next pricing cycle, and a trip-cost calculator. I built the data pipeline, the public API, and the frontend, and I still maintain it.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Public API"],
    links: [
      { label: "fuelkenya.com", href: "https://fuelkenya.com" },
      { label: "API docs", href: "https://docs.fuelkenya.com" },
    ],
    accent: "#3dd6ff",
  },
];

export const otherProjects = [
  {
    name: "AnchorPay",
    description:
      "An open-source Wallet-as-a-Service backend, the kind of payment infrastructure behind the zero-downtime wallet migrations I've led in production.",
    stack: ["NestJS", "PostgreSQL", "Redis", "Docker"],
    href: "https://github.com/erickarugu/anchorpay-be",
  },
  {
    name: "The Flex",
    description:
      "A property rental platform with a full admin dashboard, Hostaway API sync for guest reviews, and Google reviews integration.",
    stack: ["Next.js 15", "React 19", "shadcn/ui", "Supabase"],
    href: "https://the-flex-one.vercel.app",
  },
  {
    name: "FilesDrive",
    description:
      "A cheaper Google Drive alternative: simple, fast file storage without the enterprise price tag.",
    stack: ["Next.js", "TypeScript"],
    href: "https://filesdrive.xyz",
  },
];

export type ExperienceItem = {
  role: string;
  org: string;
  period: string;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Senior LLM Training Engineer",
    org: "Turing",
    period: "Mar 2026 - Present",
    points: [
      "Passed rigorous technical vetting to join the top 1% of Turing's global engineering network.",
      "Train and evaluate AI coding agents on complex system architecture and algorithmic problem-solving to improve LLM code-generation quality.",
    ],
  },
  {
    role: "Co-Founder & CTO",
    org: "Fleetsimplify",
    period: "Feb 2023 - Mar 2026",
    points: [
      "Architected and executed a zero-downtime emergency migration of 10,000+ user financial wallets and payment infrastructure to a new provider, protecting the company's core revenue stream.",
      "Designed and ran a resilient GCP + Kubernetes infrastructure supporting 12,000+ users at 99.9% uptime.",
      "Directed the migration from React.js to Next.js (SSR), cutting page load times by 50% and improving retention.",
      "Led a team of 5 engineers: Git workflows, deployment standards, code review, and SOLID architecture.",
    ],
  },
  {
    role: "Senior Backend Consultant (Fractional)",
    org: "Qawqal",
    period: "Nov 2023 - Oct 2025",
    points: [
      "Built a scalable NestJS + GraphQL + PostgreSQL backend serving 10,000+ users, with a strong focus on query optimization and API design.",
      "Shipped a low-latency video streaming feature using FFmpeg, Node.js, and Redis caching.",
      "Containerized services on GCP and AWS S3 with automated build and deploy pipelines.",
    ],
  },
  {
    role: "Software Engineer",
    org: "Fleetsimplify",
    period: "Nov 2021 - Feb 2023",
    points: [
      "Digitized manual fleet management operations into automated workflows.",
      "Built a digital payment system from scratch with OAuth 2.0 and OpenID Connect, processing over $3M in automated revenue collection.",
    ],
  },
  {
    role: "Web Consultant",
    org: "Kayana Create",
    period: "Oct 2021 - Mar 2022",
    points: [
      "Redesigned an e-learning platform using WordPress, Vue.js (Composition API), and modern JavaScript.",
      "Upgraded and maintained three company websites, improving SEO and load performance.",
    ],
  },
];

export const skills: { category: string; items: string[] }[] = [
  { category: "Languages", items: ["TypeScript", "JavaScript (ES6+)", "Python", "SQL"] },
  {
    category: "Backend",
    items: ["NestJS", "Node.js", "Express", "GraphQL", "REST APIs", "OAuth 2.0", "OpenID Connect"],
  },
  {
    category: "Frontend",
    items: ["Next.js", "React", "Vue.js", "Tailwind CSS", "Redux", "Pinia"],
  },
  {
    category: "Data",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Prisma", "Drizzle ORM", "TypeORM"],
  },
  {
    category: "Infra & DevOps",
    items: ["Kubernetes", "Docker", "Google Cloud Platform", "AWS", "CI/CD"],
  },
  {
    category: "Other",
    items: ["System Design", "Microservices", "AI Coding Agents"],
  },
];

export const education = {
  degree: "BSc. Applied Physics and Computer Science",
  school: "Multimedia University of Kenya",
  period: "2016 - 2020",
};

export const certification = {
  name: "Kubernetes and Cloud Native Associate (KCNA)",
  issuer: "The Linux Foundation",
};
