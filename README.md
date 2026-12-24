# Matthew Oluwajuwon: Portfolio

Personal portfolio built with [Astro](https://astro.build). It's a static site with no framework JavaScript. The home page is about 13 KB gzipped with all CSS inlined.

## Run it

Requires Node 22.23.4 or newer (`nvm use` reads `.nvmrc`).

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # content check + type-check + build to dist/
npm run preview   # serve the production build
npm run check:content  # just the content check (see below)
npm run cv        # rebuild the CV PDF from src/data/ (see below)
```

## Where things live

| To change…                              | Edit                                          |
| --------------------------------------- | --------------------------------------------- |
| Name, title, headline, intro, focus areas, availability, socials, stats | `src/data/site.ts` |
| Work history                            | `src/data/experience.ts`                      |
| Skills (technologies in three tiers, then AI, architecture and leadership), education, certifications | `src/data/skills.ts` |
| "How I work" steps and AI toolkit       | `src/data/approach.ts` (also the About pillars) |
| Case studies and earlier-product cards  | `src/content/projects/*.md` (`caseStudy: false` = small card) |
| Blog posts                              | `src/content/blog/*.md`                       |
| About text (also the CV's profile)      | `about` in `src/data/site.ts`                 |
| Colours, spacing, fonts                 | `src/styles/global.css` (tokens at the top)   |
| CV download                             | `npm run cv` (see below)                      |

In `experience.ts`, `approach.ts` and the `about` text, wrap text in `**double asterisks**` to bold it (used for metrics).
The "At a glance" card takes its current and previous roles from `experience.ts`.

## Add your photo

Save a square headshot (at least 400×400) as `src/assets/profile.jpg` (or `.png`/`.webp`). It's converted to AVIF/WebP at build time. Until then the hero shows your initials.

## Turn on the contact form

The form uses [Web3Forms](https://web3forms.com) (free, no backend).

1. Go to web3forms.com, enter the email address messages should go to, and copy the access key they email you.
2. Copy `.env.example` to `.env` and set `PUBLIC_WEB3FORMS_KEY=<your key>`.
3. On your host (Vercel/Netlify), add the same environment variable.

Without a key, the contact section shows your email, LinkedIn, GitHub and CV only. Nothing looks broken.

The form asks "What's this about?" (the options are `topics` in `src/components/sections/Contact.astro`), and the answer is added to the email subject. With JavaScript, each field shows its own error message; without it, the browser's built-in checks apply. A hidden `botcheck` field catches simple spam bots.

## Write a post

Add a Markdown file to `src/content/blog/`:

```md
---
title: My post
description: One sentence for the list and for social previews.
pubDate: 2026-12-15
tags: [AI, Engineering]
draft: false
---

Your content…
```

Posts with `draft: true` show in `npm run dev` (marked "Draft") but are left out of the production build. The "Writing" link, home page section and RSS link appear once at least one post is published. Posts can also be `.mdx` to include components such as architecture diagrams.

### Technical posts

Start from [`docs/post-template.mdx`](docs/post-template.mdx): copy it to `src/content/blog/<slug>.mdx`. It sets out the structure, with a note under each heading on what goes there:

1. **The problem**: the real situation, starting from one concrete example
2. **How it fits together**: an architecture diagram of the part the post is about
3. **How it works**: the implementation and the decisions in it, with a short code example where it helps
4. **The trade-offs**: what it cost and what was considered instead
5. **The result**: numbers only if they were measured, and how they were measured
6. **What I learned**

The notes are MDX comments (`{/* … */}`), so they never show on the page. Even so, the build stops if a published post still has a note, a `TODO` or a draft's "Before publishing" list, so delete each note as you write its section.

## Add a case study

Add a Markdown file to `src/content/projects/` (copy an existing one). Frontmatter fields:

- `order`: position in the grid
- `description`: optional, up to 160 characters, for search results and link previews. Without it, `summary` is used, and search engines cut anything much past 160 characters.
- `tags`: short labels for the project card
- `stack`: the technology stack by category, shown at the end of the case study (falls back to `tags` if empty):
  ```yaml
  stack:
    - group: Backend
      items: [NestJS, Fastify]
  ```
- `metrics`: big numbers shown on the card and page
- `posts`: related blog posts by file name, e.g. `[building-moniebot]`. The case study lists them and each post links back.
- `links.live` / `links.repo`: optional buttons
- `caseStudy: false`: card only, no page

Every case study uses the same sections, as `##` headings in this order, so readers can compare them:
**Overview · My role and ownership · Architecture · Engineering challenges · Technical decisions · Results**.
The stack and related writing are added after them automatically. With three or more sections, the page shows an
"On this page" list (beside the text on wide screens, above it on narrow ones).

Put screenshots in `src/assets/projects/` and reference them from the Markdown, e.g. `![Chat UI](../../assets/projects/moniebot-chat.png)`. Astro optimises them.

### Architecture diagrams

Name the file `.mdx` instead of `.md` and place the diagram where it belongs in the text:

```mdx
import ArchitectureDiagram from '../../components/ArchitectureDiagram.astro';

<ArchitectureDiagram
  title="How the platform fits together"
  layers={[
    { name: 'Frontend apps', nodes: [{ id: 'web', label: 'Web app', detail: 'Next.js' }] },
    { name: 'Backend', nodes: [{ id: 'api', label: 'API', detail: 'NestJS' }] },
  ]}
  links={[{ from: 'web', to: 'api', label: 'REST over HTTPS' }]}
/>
```

Rows are drawn top to bottom and each connection is listed exactly as written, so only add links that really exist.
`from` and `to` take one id or a list. A link to an id that doesn't exist fails the build. Use `dashed: true` on a row
for code that isn't a running service, such as shared libraries.

### Content check

`npm run build` first runs `scripts/check-content.mjs`, which stops the build if a case study, published post or
`src/data/` file contains an HTML comment (it would be published in the page source), a `TODO` / `TBD` / `FIXME`
marker, an MDX comment (a note left from the post template) or a "Before publishing" heading. Drafts and code samples
are skipped. Keep notes to yourself out of the content files.

## Deploy (Vercel, recommended)

1. Push this folder to a GitHub repository.
2. Import it at vercel.com/new. Vercel detects Astro. `vercel.json` sets the build command to `npm run build`, so the content check runs on every deploy.
3. Add `PUBLIC_WEB3FORMS_KEY` under Settings → Environment Variables.
4. (Optional) Add a custom domain under Settings → Domains.

The site URL used for canonical links, the sitemap and social previews is `PRODUCTION_URL` in `astro.config.mjs` (`https://matthewoluwajuwon.site`). Every Vercel or Netlify build uses it, so change it there if the domain changes. A `SITE_URL` environment variable overrides it.

Netlify and Cloudflare Pages also work: build command `npm run build`, output directory `dist`.

## CV

`npm run cv` builds `public/Matthew-Oluwajuwon-CV.pdf` from the same data as the site (`src/data/`), so the CV and
the site always match: run it after changing your experience, skills, numbers or About text, and commit the PDF.
To fit two pages, the CV leaves out the AI toolkit grid, the freelance products and the "Familiarity and experimentation"
skills, and lists skills as text.

It prints with Google Chrome (set `CHROME_PATH` if Chrome isn't in `/Applications`) and needs `CV_PHONE` in `.env`.
The phone number appears only in the PDF, never on the site or in this repository. `npm run cv -- --keep-html`
keeps the generated HTML for checking the layout; it contains the phone number, so don't commit it.

## Social preview image and favicons

`npm run og` generates `public/og.jpg` from the details in `src/data/site.ts` (the preview card with your photo, shown when the link is shared on WhatsApp, LinkedIn, Slack and so on) and the favicons (`favicon.ico`, `icon-192.png`, `apple-touch-icon.png`). The favicons are cut from your photo in `src/assets/profile.jpg`. Run it again after changing your title or photo. If you use a new photo, adjust the `FACE` crop at the top of `scripts/generate-og.mjs` so your face fills the circle.
