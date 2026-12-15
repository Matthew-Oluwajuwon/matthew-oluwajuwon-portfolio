# Matthew Oluwajuwon: Portfolio

Personal portfolio built with [Astro](https://astro.build). It's a static site with no framework JavaScript. The home page is about 13 KB gzipped with all CSS inlined.

## Run it

Requires Node 22.23.4 or newer (`nvm use` reads `.nvmrc`).

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check + build to dist/
npm run preview   # serve the production build
```

## Where things live

| To change…                              | Edit                                          |
| --------------------------------------- | --------------------------------------------- |
| Name, title, email, socials, stats      | `src/data/site.ts`                            |
| Work history                            | `src/data/experience.ts`                      |
| Skills, education, certifications       | `src/data/skills.ts`                          |
| "How I work" steps and AI toolkit       | `src/data/approach.ts` (also the About pillars) |
| Case studies and earlier-product cards  | `src/content/projects/*.md` (`caseStudy: false` = small card) |
| Blog posts                              | `src/content/blog/*.md`                       |
| About text and the "At a glance" card   | `src/components/sections/About.astro`         |
| Hero intro                              | `src/components/sections/Hero.astro`          |
| Colours, spacing, fonts                 | `src/styles/global.css` (tokens at the top)   |
| CV download                             | Replace `public/Matthew-Oluwajuwon-CV.pdf`    |

In `experience.ts` and `approach.ts`, wrap text in `**double asterisks**` to bold it (used for metrics).

## Add your photo

Save a square headshot (at least 400×400) as `src/assets/profile.jpg` (or `.png`/`.webp`). It's converted to AVIF/WebP at build time. Until then the hero shows your initials.

## Turn on the contact form

The form uses [Web3Forms](https://web3forms.com) (free, no backend).

1. Go to web3forms.com, enter the email address messages should go to, and copy the access key they email you.
2. Copy `.env.example` to `.env` and set `PUBLIC_WEB3FORMS_KEY=<your key>`.
3. On your host (Vercel/Netlify), add the same environment variable.

Without a key, the contact section shows your email, LinkedIn, GitHub and CV only. Nothing looks broken.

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

Posts with `draft: true` show in `npm run dev` (marked "Draft") but are left out of the production build. The "Writing" link, home page section and RSS link appear once at least one post is published. Two outlines are waiting in `src/content/blog/`.

## Add a case study

Add a Markdown file to `src/content/projects/` (copy an existing one). Frontmatter fields:

- `order`: position in the grid
- `metrics`: big numbers shown on the card and page
- `links.live` / `links.repo`: optional buttons
- `caseStudy: false`: card only, no page

Put screenshots in `src/assets/projects/` and reference them from the Markdown, e.g. `![Chat UI](../../assets/projects/moniebot-chat.png)`. Astro optimises them.

## Deploy (Vercel, recommended)

1. Push this folder to a GitHub repository.
2. Import it at vercel.com/new. Vercel detects Astro, so there's nothing to configure.
3. Add `PUBLIC_WEB3FORMS_KEY` under Settings → Environment Variables.
4. (Optional) Add a custom domain under Settings → Domains.

The site URL used for canonical links, the sitemap and social previews is `PRODUCTION_URL` in `astro.config.mjs` (`https://matthewoluwajuwon.site`). Every Vercel or Netlify build uses it, so change it there if the domain changes. A `SITE_URL` environment variable overrides it.

Netlify and Cloudflare Pages also work: build command `npm run build`, output directory `dist`.

## Social preview image and favicons

`npm run og` generates `public/og.jpg` (the preview card with your photo, shown when the link is shared on WhatsApp, LinkedIn, Slack and so on) and the favicons (`favicon.ico`, `icon-192.png`, `apple-touch-icon.png`). The favicons are cut from your photo in `src/assets/profile.jpg`. Run it again after changing your title or photo. If you use a new photo, adjust the `FACE` crop at the top of `scripts/generate-og.mjs` so your face fills the circle.
