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
  /** How the role sat alongside another one, e.g. "alongside another role". Shown after `type`. */
  arrangement?: string;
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
    company: 'Eventflutter',
    type: 'Contract',
    meta: 'Event Ticketing & Vendor Marketplace Platform',
    location: 'United States · Remote',
    period: 'Nov 2026 – Present',
    caseStudy: 'event-platform',
    highlights: [
      'Lead a team of **5 engineers** behind an events marketplace where people buy tickets, and hosts hire vendors and book venues with **escrow-protected payments**: **7 React and TypeScript apps**, a **Next.js website** and a NestJS backend.',
      'Set the architecture: an Nx monorepo for the apps with shared UI, API client and type libraries, and a NestJS + Fastify backend with MongoDB, Redis and RabbitMQ, all on DigitalOcean.',
      'Stay hands-on: built the monorepo and shared libraries, the backend foundations and the CI/CD pipeline, with **290+ merged pull requests** across the apps and the website.',
      'Designed the payment-to-ticket flow (webhooks, return checks and reconciliation behind an idempotent handler): **no duplicate or lost tickets** since launch.',
      'Own how work moves from development through pilot to production, with quality gates, CI and dependency security built in, and approve every release after Playwright runs on staging.',
      'Plan the work in sprints across a frontend and backend split, set the review standards and decision records, and agree the API contracts between the web and backend teams.',
      'Set up an AI-first workflow (Claude Code with custom skills, hooks and project rules; Codex; Copilot), and used Claude Code to move every app to a new design system in **1–2 weeks against 8 planned**.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Moniepoint Group',
    meta: 'AI Customer Support Platform',
    location: 'Lagos, Nigeria · Remote',
    period: 'Jan 2025 – Nov 2026',
    caseStudy: 'moniebot',
    groups: [
      {
        name: 'Moniebot',
        description: 'AI first line of customer support',
        highlights: [
          'Built the client side of Moniebot: a streaming chat UI over Socket.IO, the chat SDK (a versioned React package other Moniepoint products install) and the handoff to human agents. Other engineers built the retrieval (RAG) and intent-routing pipeline behind it.',
          'With Moniebot answering first: a **30% reduction** in agents\' average response time, as it took simple questions off their queue, and typically about **40%** of inquiries resolved before they reached an agent.',
        ],
      },
      {
        name: 'Moniedesk',
        description: 'Real-time self-service customer support chat platform',
        highlights: [
          'Built the frontend support agents used to answer the chat and WhatsApp, Messenger, Instagram and X messages from one live inbox, and to resolve and escalate issues.',
          'Built permission-driven, role-based access control across support roles, and the handoff view that gives agents the transcript, customer details and an AI summary.',
          'Created coding-agent skills that walk other Moniepoint product teams through integrating the Moniedesk chat SDK and tailoring the bot to their own domain.',
        ],
      },
      {
        name: 'Ticket Manager',
        description: 'Escalated-ticket management for support agents',
        highlights: [
          'Built the frontend of the Ticket Manager, a separate app with queues, assignment, status history and priority cues for tickets escalated by support agents.',
        ],
      },
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'PalmPay',
    type: 'Contract',
    location: 'Ikeja, Lagos, Nigeria · On-site',
    period: 'Nov 2024 – Jan 2025',
    highlights: [
      'Designed and built the frontend of a system for moving POS agents between aggregators and business developers, which keeps their transaction history and account balances intact.',
      'Stabilised the agent platform\'s frontend with targeted bug fixes, and shipped new features on a short engagement.',
    ],
  },
  {
    role: 'Frontend Engineer',
    company: 'Xpress Payment Solutions Ltd',
    location: 'Lagos, Nigeria · Hybrid',
    period: 'Jun 2022 – Oct 2024',
    caseStudy: 'xpresspayments',
    highlights: [
      'Led frontend development of the payment gateway: one checkout for card, bank transfer, USSD, QR and wallet payments, used as a hosted page, an inline popup or payment links, plus the merchant dashboard.',
      'Built the frontend of a value-added services (VAS) platform for airtime, data and TV subscriptions, with transaction search, live status and exports.',
      'Designed and built a merchant portal: multi-step onboarding with document uploads, identity checks and review status, and one login to the company\'s other products.',
      'Built payment flows to fintech security standards: card details encrypted in the browser and never stored, and every final status confirmed by the server.',
      'Cut average page load time by **35%** by optimising the shared UI components, and improved their keyboard and screen reader support.',
      'Led the frontend through seniority rather than title: set the frontend architecture and code review standards, estimated the work and mentored other engineers.',
    ],
  },
];

/** "Earlier and shorter roles": one line each. */
export const earlierRoles: EarlierRole[] = [
  {
    role: 'Frontend Developer',
    company: 'The Dataseed Company (SeedFi)',
    type: 'Contract',
    period: 'Mar 2022 – May 2022',
    summary: 'Built the frontend of a lending product: BVN verification, the loan application and eligibility result, the borrower dashboard and staff review screens.',
    caseStudy: 'seedfi',
  },
  {
    role: 'Software Facilitator',
    company: 'Findworka',
    type: 'Contract',
    period: 'Aug 2021 – Jan 2022',
    summary: 'Wrote the frontend curriculum and mentored engineering students.',
  },
  {
    role: 'Frontend Developer',
    company: 'UBA Group',
    period: 'Feb 2020 – May 2021',
    summary: 'Responsive banking web layouts, and performance work to make them load faster.',
  },
  {
    role: 'Frontend Developer',
    company: 'Freelance',
    period: 'Jun 2019 – Jan 2020',
    summary: 'React and Vue.js web apps with REST APIs and interactive UI components.',
  },
];
