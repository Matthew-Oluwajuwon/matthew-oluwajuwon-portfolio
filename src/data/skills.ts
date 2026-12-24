export interface SkillTier {
  name: string;
  /** One line under the name saying what the tier means. */
  description: string;
  items: string[];
}

/**
 * Technologies by how deeply they've been used. The tiers were confirmed by Matthew: move an item between
 * tiers only when he says so, never to make the list look stronger.
 */
export const skillTiers: SkillTier[] = [
  {
    name: 'Core production experience',
    description: 'Used every day and shipped across several roles.',
    items: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Node.js',
      'NestJS',
      'Express',
      'MongoDB',
      'PostgreSQL',
      'Redis',
      'REST APIs',
      'WebSockets / Socket.IO',
      'Nx monorepos',
      'Redux',
      'Zustand',
      'TanStack Query',
      'Tailwind CSS',
      'Jest',
      'React Testing Library',
      'Vitest',
      'Playwright',
      'GitHub Actions',
    ],
  },
  {
    name: 'Working knowledge',
    description: 'Used in production, on fewer projects.',
    items: [
      'Fastify',
      'RabbitMQ',
      'GraphQL',
      'JWT',
      'OAuth (Google, Apple)',
      '2FA',
      'React Native',
      'Expo',
      'Micro-frontends',
      'Prisma',
      'Mongoose',
      'AWS (S3, Lambda)',
      'Docker',
      'DigitalOcean (App Platform)',
      'Vercel',
      'Render',
      'Firebase',
      'Netlify',
      'Cypress',
      'SonarCloud',
    ],
  },
  {
    name: 'Familiarity and experimentation',
    description: 'Tried in side projects, not in production.',
    items: ['Three.js'],
  },
];

export interface SkillGroup {
  name: string;
  items: string[];
}

/** What the technologies are used for: AI, architecture and leadership. */
export const skills: SkillGroup[] = [
  {
    name: 'AI engineering',
    items: [
      'LLM applications',
      'Streaming responses',
      'Human-in-the-loop handoff',
      'Chat SDKs',
      'Prompt engineering',
      'AI agent skills',
      'AI-assisted development (Claude Code, Codex, Copilot)',
    ],
  },
  {
    name: 'Engineering and architecture',
    items: [
      'System design',
      'Technical architecture',
      'API design',
      'Authentication and authorization',
      'State management',
      'Design systems',
      'Performance optimisation',
      'CI/CD',
      'Automated testing',
      'Code quality',
    ],
  },
  {
    name: 'Engineering leadership',
    items: [
      'Technical leadership',
      'Team management',
      'Code reviews',
      'Engineering standards',
      'Sprint planning',
      'Technical decision-making',
      'Release management',
      'Developer productivity',
      'Mentoring',
    ],
  },
];

export interface Credential {
  title: string;
  detail: string;
}

export const education: { school: string; awards: Credential[] } = {
  school: 'Lagos State Polytechnic',
  awards: [
    { title: 'HND, Agricultural Extension and Management', detail: '2017 – 2019' },
    { title: 'OND, Agricultural Technology', detail: '2014 – 2016' },
  ],
};

export const certifications: Credential[] = [
  { title: 'Modern React and Redux for Enterprise: React for Senior Engineers', detail: 'Udemy' },
  { title: 'Microfrontend with React: A complete developer’s guide', detail: 'Udemy' },
];
