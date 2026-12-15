/**
 * Work history, newest first. Wrap numbers or names in **double asterisks** to bold them.
 * `caseStudy` links the role to a page in src/content/projects/.
 */
export interface JobGroup {
  /** Product name, e.g. "Moniebot". */
  name: string;
  description: string;
  highlights: string[];
}

export interface Job {
  role: string;
  company: string;
  type?: 'Contract' | 'Part-time';
  /** Extra context shown under the title, e.g. team or stack. */
  meta?: string;
  location?: string;
  period: string;
  highlights?: string[];
  /** Use instead of `highlights` to split a role into products. */
  groups?: JobGroup[];
  caseStudy?: string;
}

export interface EarlierRole {
  role: string;
  company: string;
  type?: 'Contract' | 'Part-time';
  period: string;
  summary: string;
  caseStudy?: string;
}

export const experience: Job[] = [
  {
    role: 'Head of Engineering',
    company: 'Event Ticketing & Vendor Marketplace Platform',
    type: 'Contract',
    meta: 'Nx monorepo · React / Next.js apps and a NestJS backend',
    period: 'Mar 2026 – Present',
    caseStudy: 'event-platform',
    highlights: [
      'Lead a team of **5 engineers** building the full platform: **6 React / Next.js apps** (attendee, event organiser, vendor and venue owner, sales agent, ticket scanner, marketing site) in an Nx monorepo, plus the NestJS backend.',
      'Backend on NestJS + Fastify with MongoDB, Redis and RabbitMQ; real-time updates over Socket.IO; JWT auth with Google / Apple sign-in and 2FA; QR ticketing, PDF generation and push notifications.',
      'Set up an AI-first engineering workflow (Claude Code with custom skills, hooks and project rules; Codex; Copilot). Used Claude Code to migrate an entire application to a new design system in days.',
      'Enforced quality on every pull request with Vitest, React Testing Library, Playwright and SonarCloud quality gates.',
    ],
  },
  {
    role: 'Frontend Engineer',
    company: 'Moniepoint Group',
    meta: 'AI Customer Support Platform',
    location: 'Lagos, Nigeria',
    period: 'Jan 2025 – Nov 2026',
    caseStudy: 'moniebot',
    groups: [
      {
        name: 'Moniebot',
        description: 'AI first line of customer support',
        highlights: [
          'Built the LLM layer behind Moniebot: RAG over the support knowledge base, prompt design, intent routing, streaming responses and handoff to human agents.',
          'Cut average response time by **30%**; Moniebot resolved up to **40%** of inquiries before they reached an agent.',
        ],
      },
      {
        name: 'Moniedesk',
        description: 'Real-time self-service customer support chat platform',
        highlights: [
          'Built the platform that let support agents resolve and escalate customer issues from one place.',
          'Created reusable AI skills that let other Moniepoint product teams integrate the Moniedesk chat SDK and tailor the bot to their own domain.',
        ],
      },
      {
        name: 'Ticket Manager',
        description: 'Escalated-ticket management for support agents',
        highlights: [
          'Built the Ticket Manager, which organised tickets escalated by support agents so complaints were triaged and resolved faster.',
        ],
      },
    ],
  },
  {
    role: 'Senior Frontend Engineer',
    company: 'Palmpay Limited',
    type: 'Contract',
    location: 'Lagos, Nigeria',
    period: 'Nov 2024 – Jan 2025',
    highlights: [
      'Designed and built a system for moving POS agents between aggregators and business developers while preserving their transaction history and account balances.',
      'Stabilised the agent platform through targeted bug fixes and shipped new features on a short engagement.',
    ],
  },
  {
    role: 'Senior Frontend Engineer',
    company: 'XpressPayments Solutions Ltd',
    location: 'Lagos, Nigeria',
    period: 'Jun 2022 – Oct 2024',
    caseStudy: 'xpresspayments',
    highlights: [
      'Led frontend development of a payment gateway for secure online transactions.',
      'Built a value-added services (VAS) bill payment platform with transaction monitoring tools.',
      'Designed and built a merchant portal covering onboarding, KYC management and access to business applications.',
      'Integrated third-party payment APIs in line with fintech security and compliance standards.',
      'Optimised shared UI components for speed, accessibility and scale, improving performance by **35%**.',
    ],
  },
];

/** "Earlier and shorter roles": one line each. */
export const earlierRoles: EarlierRole[] = [
  {
    role: 'Senior Frontend Engineer',
    company: 'The Dataseed Company (SeedFi)',
    type: 'Contract',
    period: 'Nov 2023 – Jan 2024',
    summary: 'BVN-based identity verification, a credit scoring system for loan eligibility and the borrower dashboard.',
    caseStudy: 'seedfi',
  },
  {
    role: 'Software Development Facilitator',
    company: 'Findworka Solutions Ltd',
    type: 'Part-time',
    period: 'Feb 2022 – Aug 2023',
    summary: 'Wrote the frontend curriculum and mentored engineering students.',
  },
  {
    role: 'Frontend Engineer',
    company: 'United Bank for Africa (UBA)',
    period: 'Feb 2022 – Jan 2023',
    summary:
      'Responsive banking web layouts that improved site efficiency by **40%**, and performance work that cut page load time by **30%**.',
  },
  {
    role: 'Frontend Developer',
    company: 'Freelance',
    period: 'Apr 2020 – Feb 2021',
    summary: 'React and Vue.js web apps with REST APIs and interactive UI components.',
  },
];
