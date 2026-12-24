// @ts-check
import { defineConfig, envField } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

/** The live address. Change it here if the domain ever changes. */
const PRODUCTION_URL = 'https://matthewoluwajuwon.site';

/**
 * The public URL of the site, used for canonical links, the sitemap, RSS and social previews.
 * Every hosted build (Vercel, Netlify) uses the live domain, so shared links always get a matching preview.
 * A SITE_URL environment variable overrides it; local builds use localhost.
 */
const SITE_URL =
  process.env.SITE_URL || (process.env.VERCEL || process.env.NETLIFY ? PRODUCTION_URL : 'http://localhost:4321');

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'ignore',
  build: {
    // Inline all CSS so pages render without waiting on a stylesheet request.
    inlineStylesheets: 'always',
  },
  prefetch: {
    // Prefetch internal pages on hover (only links marked with data-astro-prefetch).
    defaultStrategy: 'hover',
  },
  env: {
    schema: {
      PUBLIC_WEB3FORMS_KEY: envField.string({ context: 'client', access: 'public', optional: true }),
    },
  },
  integrations: [
    // Lets case studies and posts written as .mdx place components (such as architecture diagrams) in their text.
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/thanks'),
    }),
  ],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
    },
  },
});
