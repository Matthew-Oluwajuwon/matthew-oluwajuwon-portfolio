/**
 * Personal details used across the site (header, hero, footer, SEO).
 * Update this file first when anything about you changes.
 */
export const site = {
  name: 'Matthew Oluwajuwon',
  fullName: 'Matthew Ifeoluwa Oluwajuwon',
  initials: 'MO',
  role: 'Senior Full-Stack Engineer',
  tagline: 'Fintech · AI Products · React / Node.js',
  description:
    'Senior Full-Stack Engineer building fintech and AI-powered products end to end with React, Next.js, TypeScript, Node.js and NestJS. Based in Lagos, Nigeria. Open to remote and relocation, contract or full-time.',
  location: 'Lagos, Nigeria (UTC+1)',
  availability: 'Open to remote & relocation',
  engagement: 'Open to contract or full-time',
  email: 'matthewoluwajuwon056@gmail.com',
  /** Lives in public/. Replace the file when your CV changes. */
  cv: '/Matthew-Oluwajuwon-CV.pdf',
  socials: {
    github: 'https://github.com/Matthew-Oluwajuwon',
    linkedin: 'https://www.linkedin.com/in/matthew-oluwajuwon-815844281',
  },
} as const;

export interface Stat {
  value: string;
  prefix?: string;
  label: string;
}

/** The headline numbers shown under the hero ("In numbers" on the CV). */
export const stats: Stat[] = [
  { value: '6+', label: 'Years building fintech and AI-powered products' },
  { value: '30%', label: 'Faster average support response with Moniebot' },
  { prefix: 'up to', value: '40%', label: 'Of support inquiries resolved before an agent' },
  { value: '5', label: 'Engineers led on the event platform' },
  { value: '6 apps', label: 'Plus a backend, shipped in about 7 months' },
];
