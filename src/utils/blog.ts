import type { CollectionEntry } from 'astro:content';
import { getCategoryMeta } from '../config/constellation';

export function estimateReadingTime(rawBody: string): {
  minutes: number;
  words: number;
  label: string;
} {
  const cleaned = rawBody
    .replace(/import\s+.*?from\s+['"].*?['"];?/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`~\-[\]()]/g, ' ');

  const cjkChars = (cleaned.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const latinWords = cleaned
    .replace(/[\u4e00-\u9fff]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const words = cjkChars + latinWords;
  const minutes = Math.max(1, Math.ceil(cjkChars / 320 + latinWords / 200));

  return {
    minutes,
    words,
    label: `${minutes} 分钟阅读`,
  };
}

export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}.${m}.${d}`;
}

export function formatIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function sortPosts(posts: CollectionEntry<'blog'>[]) {
  return [...posts].sort((a, b) => {
    if (a.data.featured !== b.data.featured) {
      return a.data.featured ? -1 : 1;
    }
    return b.data.date.getTime() - a.data.date.getTime();
  });
}

export function toPostSummary(post: CollectionEntry<'blog'>) {
  const cat = getCategoryMeta(post.data.category);
  const reading = estimateReadingTime(post.body ?? '');
  const slug = post.id;

  return {
    slug,
    title: post.data.title,
    summary: post.data.summary,
    category: post.data.category,
    categoryLabel: `${cat.label} ${cat.en}`,
    tags: post.data.tags,
    date: formatIsoDate(post.data.date),
    displayDate: formatDate(post.data.date),
    readingTime: reading.label,
    readingMinutes: reading.minutes,
    words: reading.words,
    accentColor: post.data.accentColor || cat.accentColor,
    featured: post.data.featured,
    starterSample: post.data.starterSample,
    url: `https://blog.doki.top/posts/${slug}/`,
    path: `/posts/${slug}/`,
  };
}
