export type SkillCategory = 'all' | 'Languages & Web' | 'AI & Cloud' | 'Leadership';
export type ProjectCategory = 'all' | 'AI & Full-Stack' | 'Systems & C' | 'Hardware & Web3';

export interface SkillConfig {
  name: string;
  seed: number;
  base: number;
  cat: Exclude<SkillCategory, 'all'>;
  context: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  summary: string;
  highlights: string[];
  tags: string[];
  link: string;
  liveUrl?: string;
  featured?: boolean;
  year: string;
}

export interface EducationItem {
  degree: string;
  school: string;
  location: string;
  years: string;
  detail: string;
  score: number | null;
}

export interface ContactItem {
  id: string;
  label: string;
  val: string;
  href: string;
  copyable?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  status: string;
  location: string;
  current?: boolean;
  summary: string;
  highlights: string[];
}

export const HERO_TAGLINES = [
  'PR & Marketing Team at GDG on Campus REVA',
  'Building tactile 3D web apps & AI tools',
  'Second-year CSE (AI & ML) at REVA University',
  'Creator of GYANOMIRAI · Deployed on Vercel',
  'Based in Bengaluru, Karnataka',
];

export const SKILLS: SkillConfig[] = [
  {
    name: 'Python',
    seed: 2,
    base: 74,
    cat: 'Languages & Web',
    context: 'AI assistants, OCR pipelines, scripting, and backend logic',
  },
  {
    name: 'C Programming',
    seed: 1,
    base: 82,
    cat: 'Languages & Web',
    context: 'Systems CLI tools, Bresenham/Midpoint graphics, and WebAssembly logic',
  },
  {
    name: 'TypeScript & React',
    seed: 3,
    base: 68,
    cat: 'Languages & Web',
    context: 'Interactive 3D web interfaces, Vite SPAs, and modular frontend architecture',
  },
  {
    name: 'HTML & CSS 3D',
    seed: 4,
    base: 78,
    cat: 'Languages & Web',
    context: 'Perspective transforms, responsive grids, and dynamic color systems',
  },
  {
    name: 'Generative AI Integration',
    seed: 9,
    base: 76,
    cat: 'AI & Cloud',
    context: 'Connecting LLM workflows into assistants, financial advisors, and OCR tools',
  },
  {
    name: 'AWS Cloud & Supabase',
    seed: 5,
    base: 70,
    cat: 'AI & Cloud',
    context: 'Cloud foundations, PostgreSQL schemas, Row-Level Security, and Vercel deploys',
  },
  {
    name: 'Git & GitHub',
    seed: 6,
    base: 80,
    cat: 'AI & Cloud',
    context: 'Version control, open-source forks, and collaborative workflows',
  },
  {
    name: 'Marketing & Sponsorship Outreach',
    seed: 10,
    base: 84,
    cat: 'Leadership',
    context: 'PR & marketing at GDG on Campus REVA, sponsorships, and developer event growth',
  },
  {
    name: 'Team Collaboration',
    seed: 7,
    base: 88,
    cat: 'Leadership',
    context: 'Coordinating hackathons, student builders, and cross-functional builds',
  },
  {
    name: 'Problem-Solving & Communication',
    seed: 8,
    base: 85,
    cat: 'Leadership',
    context: 'Hands-on experimentation, debugging systems, and public relations',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'gyanomirai',
    title: 'GYANOMIRAI',
    category: 'AI & Full-Stack',
    year: '2026',
    featured: true,
    summary:
      'ज्ञान (Gyan) · 未来 (Mirai) — A tactile 3D career exploration, deterministic weighted skill-gap analysis, and 4-phase roadmap platform across 18 career paths and 34 prerequisite-mapped skills.',
    highlights: [
      '75%+ pointer-reactive CSS 3D surface coverage with zero WebGL bloat',
      'Deterministic topological roadmap & weighted gap-scoring engine',
      'Supabase PostgreSQL persistence with Row-Level Security RPCs',
    ],
    tags: ['React', 'Vite', 'Tailwind CSS', 'Supabase', '3D CSS', 'Vercel'],
    link: 'https://github.com/rajshekarsachin9-svg/GYANOMIRAI',
    liveUrl: 'https://gyanomirai.vercel.app',
  },
  {
    id: 'legalens-sih',
    title: 'LEGALENS — OCR Food Scanner',
    category: 'AI & Full-Stack',
    year: '2026',
    featured: true,
    summary:
      'Smart India Hackathon OCR compliance scanner that extracts ingredient labels from packaged food and delivers AI-assisted nutritional and regulatory breakdowns.',
    highlights: [
      'Python OCR extraction pipeline for noisy real-world food packaging',
      'Automated ingredient rule-checking and compliance reporting backend',
    ],
    tags: ['Python', 'OCR', 'AI Compliance', 'Computer Vision'],
    link: 'https://github.com/rajshekarsachin9-svg/LEGALENS-SIH',
  },
  {
    id: 'ipl-project',
    title: 'IPL Ticket Booking Platform',
    category: 'AI & Full-Stack',
    year: '2026',
    summary:
      'Full-stack stadium ticket discovery and booking web app built with React, Vite, React Router, and Supabase integration.',
    highlights: [
      'Interactive match schedule, seat tier selection, and booking flow',
      'Connected to Supabase backend for live match and booking persistence',
    ],
    tags: ['React', 'Vite', 'JavaScript', 'Supabase'],
    link: 'https://github.com/rajshekarsachin9-svg/IPL-Project',
  },
  {
    id: 'atlas-ai',
    title: 'ATLAS — Personal AI Assistant',
    category: 'AI & Full-Stack',
    year: '2025',
    summary:
      'Interactive personal AI assistant exploring generative AI integration, structured task automation, and natural everyday command workflows in Python.',
    highlights: [
      'Prompt-driven task orchestration and context-aware replies',
      'Modular Python command handlers for daily productivity workflows',
    ],
    tags: ['Python', 'Generative AI', 'Automation'],
    link: 'https://github.com/rajshekarsachin9-svg',
  },
  {
    id: 'ai-financial-advisor',
    title: 'AI-Powered Financial Advisor',
    category: 'AI & Full-Stack',
    year: '2025',
    summary:
      'Generative AI personal finance advisor helping users evaluate budgets, spending patterns, and savings goals through guided reasoning.',
    highlights: [
      'Structured financial prompt templates for clear budget breakdowns',
      'Clean web UI pairing Python reasoning with readable spending insights',
    ],
    tags: ['Python', 'HTML / CSS', 'Generative AI', 'FinTech'],
    link: 'https://github.com/rajshekarsachin9-svg',
  },
  {
    id: '2d-graphics-editor',
    title: '2D Graphics Editor (C)',
    category: 'Systems & C',
    year: '2026',
    summary:
      "Menu-driven 2D ASCII canvas editor in C implementing Bresenham's Line Drawing and Midpoint Circle algorithms for geometric primitives.",
    highlights: [
      'Integer-arithmetic Bresenham line and Midpoint circle rasterization',
      'Supports lines, rectangles, circles, and triangles on an 80×24 grid',
    ],
    tags: ['C Programming', 'Bresenham', 'Midpoint Circle', 'Graphics'],
    link: 'https://github.com/rajshekarsachin9-svg/Mini-Project_CProgg',
  },
  {
    id: 'water-supply-scheduler',
    title: 'Water Supply Zone Scheduler',
    category: 'Systems & C',
    year: '2026',
    summary:
      'C CLI tool addressing intermittent piped water supply in Indian cities with zone-based schedules, live supply checks, and tank fill/miss logging.',
    highlights: [
      'Zone-indexed schedule lookup and active window verification',
      'Interactive logging to reduce missed municipal supply slots',
    ],
    tags: ['C Programming', 'CLI', 'Systems', 'Civic Tech'],
    link: 'https://github.com/rajshekarsachin9-svg/AIFI_Prac',
  },
  {
    id: 'eportfolio',
    title: 'ePortfolio (WASM + 3D)',
    category: 'Systems & C',
    year: '2026',
    summary:
      'This interactive 3D portfolio powered by React, TypeScript, and compiled WebAssembly (WAT/C) driving particle hashing, skill scores, and experience counters.',
    highlights: [
      'Custom WebAssembly binary executing C-equivalent math in the browser',
      'Pointer-reactive 3D surfaces and dynamic section color worlds',
    ],
    tags: ['React', 'TypeScript', 'WebAssembly', 'C', 'Vercel'],
    link: 'https://github.com/rajshekarsachin9-svg/E-Portfolio',
    liveUrl: 'https://e-portfolio-rouge-seven.vercel.app',
  },
  {
    id: 'vibekit',
    title: 'VibeKit (Algorand Stack)',
    category: 'Hardware & Web3',
    year: '2026',
    summary:
      'Agentic stack for Algorand builders working across Claude Code, Cursor, and VS Code Copilot — featuring MCP tools, AI skills, and Flowguard.',
    highlights: [
      'MCP server integration and reusable AI developer workflows',
      'TypeScript & Bun architecture with Algorand smart contract tooling',
    ],
    tags: ['TypeScript', 'Algorand', 'MCP', 'Claude Code', 'Bun'],
    link: 'https://github.com/rajshekarsachin9-svg/vibekit',
    liveUrl: 'https://getvibekit.ai',
  },
  {
    id: 'shardeum-kit',
    title: 'Shardeum Starter Kit',
    category: 'Hardware & Web3',
    year: '2026',
    summary:
      'Smart contract development and EVM testnet deployment starter kit built with Hardhat and Solidity for Shardeum Layer 1.',
    highlights: [
      'Preconfigured Hardhat scripts and Shardeum Mezame testnet RPC setup',
      'End-to-end Solidity compilation, test, and deployment workflow',
    ],
    tags: ['Solidity', 'Hardhat', 'Shardeum', 'Web3'],
    link: 'https://github.com/rajshekarsachin9-svg/Shardeum-kit',
  },
  {
    id: 'f1-wheel-simulator',
    title: 'F1 Wheel Simulator',
    category: 'Hardware & Web3',
    year: '2025',
    summary:
      'Formula 1 steering wheel simulator modeling multi-function telemetry controls, rotary mode switches, and real-time driver input responsiveness.',
    highlights: [
      'Low-latency state transitions for telemetry dials and shift indicators',
      'Combines C control logic with Python/web visual feedback',
    ],
    tags: ['C Programming', 'Python', 'Simulation', 'Telemetry'],
    link: 'https://github.com/rajshekarsachin9-svg',
  },
  {
    id: 'iot-weather-station',
    title: 'IoT Weather Station',
    category: 'Hardware & Web3',
    year: '2025',
    summary:
      'Connected environmental monitoring station capturing live temperature and humidity sensor telemetry for accessible dashboard logging.',
    highlights: [
      'Microcontroller sensor sampling and structured telemetry streaming',
      'Bridges hardware sensor readings with software monitoring dashboards',
    ],
    tags: ['C Programming', 'Python', 'IoT Sensors', 'Telemetry'],
    link: 'https://github.com/rajshekarsachin9-svg',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech — Computer Science & Engineering (AI & ML)',
    school: 'REVA University',
    location: 'Bengaluru, Karnataka',
    years: 'Aug 2025 – Aug 2029',
    detail:
      'Second-year undergraduate specialising in Artificial Intelligence & Machine Learning, serving on the GDG REVA PR & Marketing Team (formerly AWS Cloud Club REVA), hackathons, and full-stack 3D engineering.',
    score: null,
  },
  {
    degree: 'Pre-University (Grade 12 — CBSE, PCMC)',
    school: 'JSS Public School',
    location: 'Bengaluru, Karnataka',
    years: 'Apr 2023 – Apr 2025',
    detail:
      'Completed higher secondary studies in Physics, Chemistry, Mathematics, and Computer Science.',
    score: null,
  },
  {
    degree: 'Secondary Education (Grade 10 — ICSE, PCMC)',
    school: 'ACTS Secondary School',
    location: 'Bengaluru, Karnataka',
    years: 'Completed',
    detail: 'Graduated with distinction and foundational programming curiosity.',
    score: 906,
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'gdg-reva',
    role: 'PR & Marketing Team Member',
    organization: 'Google Developer Group (GDG) on Campus · REVA University',
    period: 'Dec 2026 – Present',
    status: 'Current Role',
    location: 'Bengaluru, Karnataka',
    current: true,
    summary:
      'Joined Google Developer Group (GDG) REVA Bengaluru this month to drive public relations, marketing campaigns, speaker outreach, and student developer community momentum across campus tech events and workshops.',
    highlights: [
      'GDG on Campus REVA',
      'Public Relations',
      'Marketing Campaigns',
      'Community Growth',
      'Speaker & Sponsor Outreach',
      'Developer Advocacy',
    ],
  },
  {
    id: 'aws-reva',
    role: 'Former PR & Marketing Team Member',
    organization: 'AWS Cloud Club · REVA University',
    period: 'Mar 2026 – Dec 2026',
    status: 'Past Tenure · 9 Months',
    location: 'Hybrid · Bengaluru, Karnataka',
    current: false,
    summary:
      'Contributed across public relations, sponsorship outreach, and event marketing for the AWS Student Builder Group at REVA University over a 9-month tenure before transitioning to GDG REVA.',
    highlights: [
      'Public Relations',
      'Sponsorship Outreach',
      'Event Marketing',
      'Team Collaboration',
      'AWS Cloud Community',
    ],
  },
];

export const CONTACT_LINKS: ContactItem[] = [
  {
    id: 'email',
    label: 'Email',
    val: 'rajshekarsachin9@gmail.com',
    href: 'mailto:rajshekarsachin9@gmail.com',
    copyable: true,
  },
  {
    id: 'phone',
    label: 'Phone',
    val: '+91 97393 13887',
    href: 'tel:+919739313887',
    copyable: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    val: 'github.com/rajshekarsachin9-svg',
    href: 'https://github.com/rajshekarsachin9-svg',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    val: 'K Raj Shekar · LinkedIn',
    href: 'https://www.linkedin.com/in/k-raj-shekar-a6b519352',
  },
  {
    id: 'location',
    label: 'Location',
    val: 'Bengaluru, Karnataka, India',
    href: '#contact',
  },
];

export function filterProjectsByCategory(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'all') return projects;
  return projects.filter((p) => p.category === category);
}

export function filterSkillsByCategory(
  skills: SkillConfig[],
  category: SkillCategory
): SkillConfig[] {
  if (category === 'all') return skills;
  return skills.filter((s) => s.cat === category);
}
