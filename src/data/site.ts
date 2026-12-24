/**
 * Personal details used across the site (header, hero, footer, SEO).
 * Update this file first when anything about you changes.
 */
export const site = {
  name: 'Matthew Oluwajuwon',
  fullName: 'Matthew Ifeoluwa Oluwajuwon',
  initials: 'MO',
  role: 'Senior Full-Stack Engineer & Engineering Lead',
  /** The hero's main line. Wrap words in **double asterisks** to colour them. */
  headline:
    'I build production‑grade **fintech and AI products**, and lead engineering teams from architecture to production.',
  intro:
    'I architect and deliver scalable digital products, from complex frontend applications and backend systems to AI-powered platforms. Experienced in payment systems, merchant KYC, LLM applications and AI-first engineering workflows.',
  focusAreas: [
    'Fintech Engineering',
    'Full-Stack Development',
    'AI Product Engineering',
    'Technical Architecture',
    'Engineering Leadership',
  ],
  description:
    'Senior Full-Stack Engineer & Engineering Lead building fintech and AI products with React, Next.js, TypeScript, Node.js and NestJS. Lagos, Nigeria; open to remote.',
  location: 'Lagos, Nigeria (UTC+1)',
  availability: 'Open to remote & relocation',
  engagement: 'Full-time, contract or freelance',
  /** Used in the contact section and the social preview image. */
  openTo: 'Open to senior and lead roles',
  availabilityStatement:
    "I'm open to senior and lead engineering roles, full-time or contract, and to freelance projects.",
  email: 'matthewoluwajuwon056@gmail.com',
  /** Lives in public/. Built from src/data/ by `npm run cv`. */
  cv: '/Matthew-Oluwajuwon-CV.pdf',
  /** This site's own source code, linked from the projects section and the footer. */
  sourceRepo: 'https://github.com/Matthew-Oluwajuwon/matthew-oluwajuwon-portfolio',
  socials: {
    github: 'https://github.com/Matthew-Oluwajuwon',
    linkedin: 'https://www.linkedin.com/in/matthew-oluwajuwon-815844281',
  },
} as const;

/** The About section's text, also the CV's profile. Wrap words in **double asterisks** to bold them. */
export const about: string[] = [
  "I'm a senior full-stack engineer and engineering lead with **6+ years** building fintech and AI-powered products for some of Nigeria's largest banks and payment companies, including UBA, XpressPayments, PalmPay and Moniepoint.",
  'As **Head of Engineering at Eventflutter**, I lead a team of five engineers building **seven React and TypeScript apps and a Next.js website**. I set the architecture, plan the work, set the code review standards, agree the API contracts between the web and backend teams, and own how work moves to production, with an AI-first workflow and quality gates on every pull request. I stay hands-on, with **290+ merged pull requests**.',
  'I work **end to end**: React, Next.js and TypeScript on the front end; Node.js, NestJS, PostgreSQL, MongoDB and Redis on the back end. My fintech work covers **payment gateways, merchant KYC, BVN verification and loan applications**. At Moniepoint I built the streaming chat UI, chat SDK and human-handoff flows for **Moniebot**, an LLM support assistant, and the frontend support agents use in Moniedesk.',
];

export interface Stat {
  value: string;
  prefix?: string;
  label: string;
}

/** The headline numbers shown under the hero ("In numbers" on the CV). */
export const stats: Stat[] = [
  { value: '6+', label: 'Years building fintech and AI-powered products' },
  { value: '5', label: 'Engineers led at Eventflutter' },
  { value: '7 apps', label: 'Plus a Next.js website, built by my team' },
  { value: '30%', label: "Reduction in agents' average response time with Moniebot" },
  { prefix: 'about', value: '40%', label: 'Of support inquiries typically resolved by Moniebot' },
];
