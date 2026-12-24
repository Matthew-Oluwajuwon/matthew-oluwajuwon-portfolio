/** Strengths, working process and AI toolkit, from the CV. */

export interface Pillar {
  title: string;
  body: string;
}

/** The three strengths shown in the About section. */
export const pillars: Pillar[] = [
  {
    title: 'Lead the team, own the delivery',
    body: 'Head of Engineering for a team of five: I set the architecture, plan the work, set the code review standards and own releases. An AI-first workflow with quality gates on every pull request.',
  },
  {
    title: 'One engineer, end to end',
    body: 'React, Next.js and TypeScript on the front end; Node.js, NestJS, PostgreSQL, MongoDB and Redis on the back end; real-time systems over Socket.IO and RabbitMQ.',
  },
  {
    title: 'Built for regulated money',
    body: 'Payment gateways, merchant KYC, BVN verification and loan applications, built to fintech security standards: encrypted card details, masked personal data and server-confirmed payments.',
  },
];

/** "How I work" steps. */
export const steps: Pillar[] = [
  {
    title: 'Build with an AI-first workflow',
    body: 'Claude Code with custom skills, hooks and project rules, alongside Codex and Copilot.',
  },
  {
    title: 'Quality gates',
    body: 'Lint, type-checks, Vitest, React Testing Library and a SonarCloud gate on every pull request; Playwright end-to-end tests on staging before every release.',
  },
  {
    title: 'Ship and iterate',
    body: 'CI/CD with GitHub Actions, staging before production, deployed on DigitalOcean, Vercel, Render, Firebase or AWS.',
  },
];

/** "AI toolkit: how I deliver faster and better". */
export const toolkit: Pillar[] = [
  {
    title: 'LLM applications',
    body: "The streaming chat UI, chat SDK and human-handoff flows for Moniebot, an LLM support assistant grounded in Moniepoint's support knowledge base.",
  },
  {
    title: 'Reusable AI skills',
    body: 'Coding-agent skills that walk other Moniepoint product teams through integrating the Moniedesk chat SDK and tailoring the bot to their own domain.',
  },
  {
    title: 'Claude Code',
    body: "Custom skills, hooks and project rules in the team's AI-first workflow.",
  },
  {
    title: 'Codex and Copilot',
    body: 'Part of the same AI-first engineering workflow, alongside Claude Code.',
  },
];

/** Highlighted line under the toolkit. Wrap text in **double asterisks** to bold it. */
export const toolkitHighlight =
  '**With Claude Code, we moved every Eventflutter app to a new design system in one to two weeks, against eight planned.** Every pull request on that platform passes lint, type-checks, Vitest, React Testing Library and SonarCloud, and Playwright runs on staging before every release.';
