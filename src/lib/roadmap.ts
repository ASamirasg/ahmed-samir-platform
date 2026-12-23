import data from '../data/roadmaps.json';

export type TopicStatus = 'open' | 'locked' | 'building';

/**
 * `public` is set only after an anonymous check of the file's Drive link: true
 * when the link opens for a signed-out visitor, false or absent when it does
 * not. The chapter page never embeds or links a file that is not public, so a
 * visitor never meets a broken player or a dead link.
 */
export type TopicFile = { id: string; name: string; label: string; kind?: 'file' | 'folder'; public?: boolean };

export type Topic = {
  code: string;
  title: string;
  status: TopicStatus;
  videos: { id: string; name: string; mb: number; public?: boolean }[];
  files?: TopicFile[];
  deck: { id: string; name: string; public?: boolean } | null;
  quiz: boolean;
};

export type Chapter = {
  code: string;
  title: string;
  state: 'ready' | 'partial' | 'production';
  /** When set, the chapter lives in another track and this is its page. */
  href?: string | null;
  access: 'free' | 'paid';
  intro: {
    covers?: string;
    why?: string;
    can?: string[];
    buildsOn?: string;
    leadsTo?: string;
  } | null;
  /**
   * The preface a chapter page opens with. Only chapters that carry it get the
   * preface and its video; every other chapter page renders as before.
   */
  preface?: {
    /** A YouTube Unlisted video. While `id` is empty the frame shows a quiet slot. */
    video?: { provider?: 'youtube'; id?: string; title?: string };
  } | null;
  topics: Topic[];
  openCount: number;
  lockedCount: number;
  buildingCount: number;
  videosCount: number;
};

export type Stage = { kicker: string; label: string; desc: string; codes: string[] };

export type Track = {
  id: string;
  title: string;
  hasChapters: boolean;
  courseHref?: string | null;
  note: string | null;
  measuredAt: string | null;
  stages: Stage[];
  chapters: Chapter[];
  modules: string[];
};

const tracks = (data as unknown as { tracks: Track[] }).tracks;

export const allTracks = tracks;

export function trackById(id: string): Track | undefined {
  return tracks.find((t) => t.id === id);
}

export function trackTotals(t: Track) {
  return {
    chapters: t.chapters.length,
    topics: t.chapters.reduce((n, c) => n + c.topics.length, 0),
    ready: t.chapters.filter((c) => c.state === 'ready').length,
    videos: t.chapters.reduce((n, c) => n + c.videosCount, 0),
  };
}

export function stageChapters(t: Track, stage: Stage): Chapter[] {
  return stage.codes.map((code) => t.chapters.find((c) => c.code === code)).filter((c): c is Chapter => Boolean(c));
}

export function chapterPath(trackId: string, code: string): string {
  return `/courses/${trackId}/chapter/${code}/`;
}

export function roadmapPath(trackId: string): string {
  return `/courses/${trackId}/roadmap/`;
}

export function driveView(id: string): string {
  return `https://drive.google.com/file/d/${id}/view`;
}

export function driveFolder(id: string): string {
  return `https://drive.google.com/drive/folders/${id}`;
}

export function drivePreview(id: string): string {
  return `https://drive.google.com/file/d/${id}/preview`;
}

export function stateLabel(c: Chapter): string {
  return c.state === 'ready' ? 'Ready' : 'In production';
}

export function accessLabel(c: Chapter): string {
  return c.access === 'free' ? 'Free' : 'Paid';
}

export function opensLabel(c: Chapter): string {
  if (c.access === 'free') return `${c.openCount} topics open in full`;
  if (c.openCount === 0) return 'In production';
  if (c.lockedCount === 0) return `${c.openCount} topics open`;
  return `${c.openCount} open · ${c.lockedCount} locked`;
}

export function prevNext(t: Track, code: string): { prev?: Chapter; next?: Chapter } {
  const i = t.chapters.findIndex((c) => c.code === code);
  return {
    prev: i > 0 ? t.chapters[i - 1] : undefined,
    next: i >= 0 && i < t.chapters.length - 1 ? t.chapters[i + 1] : undefined,
  };
}
