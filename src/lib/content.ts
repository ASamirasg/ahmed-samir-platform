import site from '../data/site.json';
import social from '../data/social-links.json';
import resources from '../data/resources.json';
import islamic from '../data/islamic-studies.json';
import languages from '../data/languages.json';
import { getCollection, type CollectionEntry } from 'astro:content';

export { site, social, resources, islamic, languages };

export const ARTICLE_CATEGORIES = [
  { id: 'access-360', label: 'Access 360°' },
  { id: 'core-360', label: 'Core 360°' },
  { id: 'data-analysis', label: 'Data Analysis' },
  { id: 'design-tools', label: 'Design Tools' },
  { id: 'project-management', label: 'Project Management' },
  { id: 'telecommunications', label: 'Telecommunications' },
  { id: 'engineering-technology', label: 'Engineering & Technology' },
] as const;

export type ArticleCategoryId = (typeof ARTICLE_CATEGORIES)[number]['id'];

export function categoryLabel(id: string): string {
  return ARTICLE_CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

/* ---------------- courses ---------------- */
const courseFiles = import.meta.glob<{ default: any }>('../data/courses/*.json', { eager: true });

export type Course = {
  id: string;
  title: string;
  tagline?: string;
  subtitle?: string;
  summary: string;
  status: string;
  order?: number;
  icon?: string;
  curriculumStatus: 'published' | 'modules' | 'in-preparation';
  curriculumNote?: string;
  overview?: string[];
  audience?: string[];
  outcomes?: string[];
  prerequisites?: string[];
  careers?: string[];
  certifications?: { name: string; note?: string }[];
  modules?: { title: string; summary?: string; topics?: string[] }[];
  curriculum?: CurriculumNode | null;
  resources?: ResourceLink[];
  relatedArticles?: string[];
};

export type ResourceLink = {
  label: string;
  type: 'drive-folder' | 'pdf' | 'video' | 'link' | 'download';
  url: string;
  public?: boolean;
  note?: string;
};

export type CurriculumNode = {
  code?: string;
  title: string;
  description?: string;
  children?: CurriculumNode[];
};

export const courses: Course[] = Object.values(courseFiles)
  .map((m) => m.default as Course)
  .filter((c) => c.status !== 'draft')
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

export function getCourse(id: string): Course | undefined {
  return courses.find((c) => c.id === id);
}

export function countNodes(node?: CurriculumNode | null): number {
  if (!node) return 0;
  return 1 + (node.children ?? []).reduce((sum, c) => sum + countNodes(c), 0);
}

export function curriculumStats(course: Course) {
  const chapters = course.curriculum?.children?.length ?? 0;
  const nodes = course.curriculum ? countNodes(course.curriculum) - 1 : 0;
  const topics = (course.curriculum?.children ?? []).reduce((s, ch) => s + (ch.children?.length ?? 0), 0);
  return { chapters, topics, nodes };
}

export function maxDepth(node: CurriculumNode, depth = 1): number {
  const kids = node.children ?? [];
  if (!kids.length) return depth;
  return Math.max(...kids.map((k) => maxDepth(k, depth + 1)));
}

/* ---------------- articles ---------------- */
export type Article = CollectionEntry<'articles'>;

export function readingTime(body = ''): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(date: Date, lang: 'en' | 'ar' = 'en'): string {
  return date.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export async function publishedArticles(): Promise<Article[]> {
  const all = await getCollection('articles', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function articlePath(entry: Article): string {
  return `/articles/${entry.id}/`;
}

/* ---------------- social ---------------- */
export const configuredSocial = social.links.filter((l) => l.configured && l.url);
export const pendingSocial = social.links.filter((l) => !l.configured);
