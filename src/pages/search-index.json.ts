import type { APIRoute } from 'astro';
import { courses, publishedArticles, islamic, languages, categoryLabel, type CurriculumNode } from '../lib/content';
import { url } from '../lib/url';
import { allTracks, trackTotals } from '../lib/roadmap';

type Item = { title: string; url: string; kind: string; text: string };

function flattenCurriculum(node: CurriculumNode, out: string[], depth = 0) {
  for (const child of node.children ?? []) {
    out.push(`${child.code ? child.code + ' ' : ''}${child.title}`);
    if (depth < 2) flattenCurriculum(child, out, depth + 1);
  }
}

export const GET: APIRoute = async () => {
  const items: Item[] = [];

  for (const course of courses) {
    items.push({
      title: course.title,
      url: url(`/courses/${course.id}/`),
      kind: 'Course',
      text: [course.summary, course.subtitle, ...(course.modules ?? []).map((m) => m.title)].join(' '),
    });
    for (const chapter of course.curriculum?.children ?? []) {
      const topics: string[] = [];
      flattenCurriculum(chapter, topics);
      items.push({
        title: `${course.title} — ${chapter.code ? chapter.code + ' ' : ''}${chapter.title}`,
        url: url(`/courses/${course.id}/#chapter-${(chapter.code ?? '').replace(/\./g, '-')}`),
        kind: 'Chapter',
        text: topics.join(' · '),
      });
    }
    for (const m of course.modules ?? []) {
      items.push({
        title: `${course.title} — ${m.title}`,
        url: url(`/courses/${course.id}/#modules`),
        kind: 'Module',
        text: m.summary ?? '',
      });
    }
  }

  items.push({
    title: 'Roadmaps — every track on one page',
    url: url('/roadmaps/'),
    kind: 'Roadmaps',
    text: 'every track, chapters in teaching order, what is open now and what is still in production',
  });

  for (const t of allTracks) {
    const totals = trackTotals(t);
    items.push({
      title: `${t.title} — roadmap`,
      url: url(`/courses/${t.id}/roadmap/`),
      kind: 'Roadmap',
      text: [
        t.note ?? '',
        `${totals.ready} of ${totals.chapters} chapters ready`,
        ...t.chapters.map((c) => `${c.code} ${c.title}`),
      ].join(' · '),
    });
  }

  for (const a of await publishedArticles()) {
    items.push({
      title: a.data.title,
      url: url(`/articles/${a.id}/`),
      kind: `Article · ${categoryLabel(a.data.category)}`,
      text: [a.data.description, a.data.tags.join(' '), a.data.lang === 'ar' ? 'عربي' : 'English'].join(' '),
    });
  }

  for (const c of islamic.categories) {
    items.push({ title: `${c.title} — ${c.titleAr}`, url: url(`/islamic-studies/${c.id}/`), kind: 'Islamic Studies', text: c.summary });
  }

  for (const l of languages.languages) {
    items.push({
      title: `${l.title} — learning roadmap`,
      url: url(`/languages/${l.id}/`),
      kind: 'Languages',
      text: [l.summary, l.goal, ...l.roadmap.map((r) => `${r.level} ${r.focus}`)].join(' '),
    });
  }

  for (const p of [
    { title: 'About Ahmed Samir', url: url('/about/'), kind: 'Page', text: 'telecommunications engineer background experience' },
    { title: 'Contact', url: url('/contact/'), kind: 'Page', text: 'whatsapp telegram course enquiry training group' },
    { title: 'Courses', url: url('/courses/'), kind: 'Page', text: 'all learning tracks list' },
    { title: 'Articles', url: url('/articles/'), kind: 'Page', text: 'knowledge hub library' },
    { title: 'Search', url: url('/search/'), kind: 'Page', text: 'search everything' },
  ]) items.push(p);

  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
