// @ts-check
import { defineConfig, envField } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * The public URL of the site, used for canonical links, the sitemap, RSS and social previews.
 * Set SITE_URL when you have a custom domain. Otherwise Vercel and Netlify URLs are picked up automatically.
 */
const SITE_URL =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.NETLIFY && process.env.URL
      ? process.env.URL
      : 'http://localhost:4321');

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
