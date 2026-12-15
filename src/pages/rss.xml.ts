import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { getPosts } from '../lib/content';

export const GET: APIRoute = async (context) => {
  const posts = await getPosts({ includeDrafts: false });
  return rss({
    title: `${site.name}: Writing`,
    description: `Notes by ${site.name} on building AI products, fintech and engineering teams.`,
    site: context.site ?? 'http://localhost:4321',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.id}/`,
      categories: post.data.tags,
    })),
  });
};
