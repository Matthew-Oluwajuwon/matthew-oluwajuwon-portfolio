export interface SkillGroup {
  name: string;
  items: string[];
}

/** The four main groups, shown first and given the most weight. */
export const skills: SkillGroup[] = [
  {
    name: 'Core production experience',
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
    ],
  },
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

/** Other tools used in production, shown smaller below the main groups. */
export const otherSkills: string[] = [
  'Fastify',
  'RabbitMQ',
  'GraphQL',
  'JWT',
  'OAuth (Google, Apple)',
  '2FA',
  'Redux',
  'Zustand',
  'TanStack Query',
  'Tailwind CSS',
  'React Native',
  'Expo',
  'Micro-frontends',
  'Prisma',
  'Mongoose',
  'AWS (S3, Lambda)',
  'Docker',
  'GitHub Actions',
  'DigitalOcean (App Platform)',
  'Vercel',
  'Render',
  'Firebase',
  'Netlify',
  'Vitest',
  'Jest',
  'React Testing Library',
  'Cypress',
  'Playwright',
  'SonarCloud',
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
