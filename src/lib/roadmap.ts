import data from '../data/roadmap-access-360.json';

export type TopicStatus = 'open' | 'locked' | 'building';

export type Topic = {
  code: string;
  title: string;
  status: TopicStatus;
  videos: { id: string; name: string; mb: number }[];
  deck: { id: string; name: string } | null;
  quiz: boolean;
};

export type Chapter = {
  code: string;
  title: string;
  state: 'ready' | 'partial' | 'production';
  access: 'free' | 'paid';
  intro: {
    covers?: string;
    why?: string;
    can?: string[];
    buildsOn?: string;
    leadsTo?: string;
  } | null;
  topics: Topic[];
  openCount: number;
  lockedCount: number;
  buildingCount: number;
  videosCount: number;
};

export type Stage = { kicker: string; label: string; desc: string; codes: string[] };

export type Roadmap = {
  course: string;
  title: string;
  measuredAt: string;
  source: string;
  stages: Stage[];
  chapters: Chapter[];
};

export const roadmap = data as unknown as Roadmap;
export const chapters = roadmap.chapters;
export const totalTopics = chapters.reduce((n, c) => n + c.topics.length, 0);
export const readyCount = chapters.filter((c) => c.state === 'ready').length;

export function chapterByCode(code: string): Chapter | undefined {
  return chapters.find((c) => c.code === code);
}

export function chapterPath(code: string): string {
  return `/courses/${roadmap.course}/chapter/${code}/`;
}

export function roadmapPath(): string {
  return `/courses/${roadmap.course}/roadmap/`;
}

export function driveView(id: string): string {
  return `https://drive.google.com/file/d/${id}/view`;
}

export function drivePreview(id: string): string {
  return `https://drive.google.com/file/d/${id}/preview`;
}

/** Public label. Only two appear on the page: ready, or in production. */
export function stateLabel(c: Chapter): string {
  return c.state === 'ready' ? 'Ready' : 'In production';
}

export function accessLabel(c: Chapter): string {
  if (c.access === 'free') return 'Free';
  return 'Paid';
}

/** What the chapter page gives a visitor, in one line. */
export function opensLabel(c: Chapter): string {
  if (c.access === 'free') {
    return `${c.openCount} topics open in full`;
  }
  if (c.lockedCount === 0 && c.openCount > 0) {
    return `${c.openCount} topics open`;
  }
  if (c.openCount === 0) {
    return 'In production';
  }
  return `${c.openCount} open · ${c.lockedCount} locked`;
}

export function stageChapters(stage: Stage): Chapter[] {
  return stage.codes.map((code) => chapterByCode(code)).filter((c): c is Chapter => Boolean(c));
}

export function prevNext(code: string): { prev?: Chapter; next?: Chapter } {
  const i = chapters.findIndex((c) => c.code === code);
  return { prev: i > 0 ? chapters[i - 1] : undefined, next: i >= 0 && i < chapters.length - 1 ? chapters[i + 1] : undefined };
}
