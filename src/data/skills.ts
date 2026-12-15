export interface SkillGroup {
  name: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    name: 'AI & LLM',
    items: [
      'LLM app development',
      'RAG',
      'Prompt engineering',
      'Intent routing',
      'Streaming chat UIs',
      'Human-in-the-loop handoff',
      'AI agent skills',
      'Claude Code',
      'OpenAI Codex',
      'GitHub Copilot',
    ],
  },
  {
    name: 'Frontend',
    items: [
      'React 19',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'Redux',
      'Zustand',
      'TanStack Query',
      'Tailwind CSS',
      'React Native',
      'Expo',
      'Three.js',
    ],
  },
  {
    name: 'Backend',
    items: [
      'Node.js',
      'NestJS',
      'Express',
      'Fastify',
      'REST',
      'GraphQL',
      'WebSockets / Socket.IO',
      'RabbitMQ',
      'JWT',
      'OAuth (Google, Apple)',
      '2FA',
    ],
  },
  { name: 'Data', items: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma', 'Mongoose'] },
  {
    name: 'Cloud + DevOps',
    items: ['AWS (S3, Lambda)', 'Docker', 'CI/CD (GitHub Actions)', 'Vercel', 'Render', 'Firebase', 'Netlify'],
  },
  {
    name: 'Testing + QA',
    items: ['Vitest', 'Jest', 'React Testing Library', 'Cypress', 'Playwright', 'SonarCloud'],
  },
  {
    name: 'Architecture',
    items: ['Nx monorepos', 'Micro-frontends', 'Design systems', 'Real-time systems', 'Payment and KYC flows'],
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
