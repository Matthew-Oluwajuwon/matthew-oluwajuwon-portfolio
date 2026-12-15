/** Strengths, working process and AI toolkit, from the CV. */

export interface Pillar {
  title: string;
  body: string;
}

/** The three strengths shown in the About section. */
export const pillars: Pillar[] = [
  {
    title: 'One engineer, end to end',
    body: 'React, Next.js and TypeScript on the front end; Node.js, NestJS, PostgreSQL, MongoDB and Redis on the back end; real-time systems over Socket.IO and RabbitMQ.',
  },
  {
    title: 'Ship fast with an AI-first workflow',
    body: 'Claude Code with custom skills, hooks and project rules, plus Codex and Copilot. An entire app migrated to a new design system in days.',
  },
  {
    title: 'Built for regulated money',
    body: 'Payment gateways, merchant KYC, BVN verification and credit scoring, built to fintech security and compliance standards, with quality gates on every pull request.',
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
    body: 'Vitest, React Testing Library, Playwright and SonarCloud quality gates on every pull request.',
  },
  {
    title: 'Ship and iterate',
    body: 'CI/CD with GitHub Actions, deployed on Vercel, Render, Firebase or AWS.',
  },
];

/** "AI toolkit: how I deliver faster and better". */
export const toolkit: Pillar[] = [
  {
    title: 'LLM applications',
    body: 'RAG over the support knowledge base, prompt design, intent routing, streaming chat UIs and human handoff (Moniebot).',
  },
  {
    title: 'Reusable AI skills',
    body: 'Created so other Moniepoint product teams could integrate the Moniedesk chat SDK and tailor the bot to their own domain.',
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
  '**With Claude Code, I migrated an entire application to a new design system in days.** Every pull request on that platform runs through Vitest, React Testing Library, Playwright and SonarCloud quality gates.';
