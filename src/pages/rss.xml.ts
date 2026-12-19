import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { sortPosts } from '../utils/blog';

export async function GET(context: APIContext) {
  const posts = sortPosts(await getCollection('blog'));
  return rss({
    title: '若愚 · 杂物堆',
    description: '装机翻车、AI 互殴、动画安利，以及一些没啥用但想记下来的事 — blog.doki.top',
    site: context.site ?? 'https://blog.doki.top',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.summary,
      link: `/posts/${post.id}/`,
      categories: [post.data.category, ...post.data.tags],
    })),
    customData: `<language>zh-cn</language>`,
  });
}
