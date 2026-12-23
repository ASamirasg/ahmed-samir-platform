import site from '../data/site.json';
import social from '../data/social-links.json';
import resources from '../data/resources.json';
import { getCollection, type CollectionEntry } from 'astro:content';

export { site, social, resources };

export const ARTICLE_CATEGORIES = [
  { id: 'access-360', label: 'Access 360°' },
  { id: 'core-360', label: 'Core 360°' },
  { id: 'telecommunications', label: 'Telecommunications' },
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
  certificationNote?: string;
  modules?: { title: string; summary?: string; intro?: BilingualIntro; topics?: string[] }[];
  curriculum?: CurriculumNode | null;
  resources?: ResourceLink[];
  relatedArticles?: string[];
  /* --- optional, data-driven sections added for the 13 Dec brief --- */
  delivery?: Delivery;
  outcomeMap?: OutcomeMapItem[];
  sampleLessons?: SampleLesson[];
  labs?: Lab[];
  projects?: Project[];
  assessments?: Assessment[];
  /** PMP exam structure, rendered as the domain spine. */
  examStructure?: ExamStructure;
  /** Primavera P6 course structure, rendered unit by unit. */
  p6Structure?: P6Structure;
};

/**
 * One language's chapter or module introduction: a plain paragraph, or the
 * labelled parts (what it covers, why it matters, what you can do after it,
 * and how it connects to the chapter before and after).
 */
export type IntroText =
  | string
  | {
      covers?: string;
      why?: string;
      can?: string[];
      buildsOn?: string;
      leadsTo?: string;
    };

/** A two-language introduction to a chapter or module. Either side may be empty. */
export type BilingualIntro = { en?: IntroText; ar?: IntroText };

/** Course delivery facts. Empty strings render as "Available on request" rather than a guess. */
export type Delivery = {
  confirmed?: boolean;
  duration?: string;
  language?: string;
  method?: string;
  practical?: string;
  support?: string;
  prerequisitesNote?: string;
  audienceNote?: string;
  notes?: string;
};

/** A learning outcome, with the chapters of the curriculum that deliver it. */
export type OutcomeMapItem = {
  outcome: string;
  chapters: string[];
  detail?: string;
};

export type SampleLesson = {
  code?: string;
  title: string;
  kind: 'video' | 'pdf' | 'demo' | 'external';
  url: string;
  description?: string;
  note?: string;
};

export type Lab = {
  title: string;
  description?: string;
  chapters?: string[];
  tools?: string[];
  objectives?: string[];
  videoUrl?: string;
  resources?: ResourceLink[];
};

export type Project = {
  title: string;
  overview?: string;
  chapters?: string[];
  scope?: string[];
  tools?: string[];
  deliverables?: string[];
  media?: { label: string; url: string }[];
};

export type Assessment = {
  kind: string;
  title: string;
  description?: string;
  derived?: boolean;
};

export type ResourceLink = {
  label: string;
  type: 'drive-folder' | 'pdf' | 'video' | 'link' | 'download';
  url: string;
  public?: boolean;
  note?: string;
};

export type TopicRef = { code: string; title: string };

/** One of the three PMP exam domains, with the topics that sit under it. */
export type ExamDomain = {
  id: string;
  name: string;
  module: string;
  share: string;
  questions: string;
  line: string;
  topics: TopicRef[];
};

/** A block of topics that runs through all three domains (predictive, agile, scrum). */
export type ExamStream = { code: string; module?: string; title: string; note?: string; topics: TopicRef[] };

/** The PMP exam structure: three domains as the spine, the approach band across them, the framework below. */
export type ExamStructure = {
  intro: string;
  approach?: {
    title: string;
    body: string;
    mix: { label: string; share: string }[];
    streams: ExamStream[];
  };
  domains: ExamDomain[];
  foundation?: { module: string; title: string; body: string; note?: string; topics: TopicRef[] };
};

/** One unit of the Primavera P6 course, with its topics and the output it produces. */
export type P6Unit = { code: string; title: string; hours: number; goal?: string; output?: string; topics: TopicRef[] };
export type P6Structure = { intro: string; units: P6Unit[] };

export type CurriculumNode = {
  code?: string;
  title: string;
  description?: string;
  /** Short introduction to the chapter. English is authored by Instinct, Arabic by Ahmed. */
  intro?: BilingualIntro;
  /** Per-topic external resources (for example a Drive folder). Rendered as buttons when a url is set. */
  resources?: ResourceLink[];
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
