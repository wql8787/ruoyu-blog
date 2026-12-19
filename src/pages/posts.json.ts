import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { sortPosts, toPostSummary } from '../utils/blog';

export const GET: APIRoute = async () => {
  const rawPosts = sortPosts(await getCollection('blog'));
  const payload = rawPosts.map((post) => {
    const s = toPostSummary(post);
    return {
      slug: s.slug,
      title: s.title,
      summary: s.summary,
      category: s.category,
      categoryLabel: s.categoryLabel,
      tags: s.tags,
      date: s.date,
      readingTime: s.readingTime,
      accentColor: s.accentColor,
      url: s.url,
    };
  });

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
    },
  });
};
