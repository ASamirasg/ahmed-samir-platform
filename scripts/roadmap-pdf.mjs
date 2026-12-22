// Builds one printable PDF per track from the same data the site's roadmap pages use
// (src/data/roadmaps.json). Content mirrors the live page: stages, chapters, topic
// counts, free/paid marker and what opens today.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

const SITE = new URL('..', import.meta.url).pathname.replace(/\/$/, '');
const OUT = join(SITE, 'public/downloads');
const HTML_TMP = join(SITE, '.roadmap-pdf-tmp');
const SITE_URL = 'https://asamirasg.github.io/ahmed-samir-platform';
const data = JSON.parse(readFileSync(join(SITE, 'src/data/roadmaps.json'), 'utf8'));

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const stateLabel = (c) => (c.state === 'ready' ? 'Ready' : c.state === 'partial' ? 'Partly ready' : 'In production');
const accessLabel = (c) => (c.access === 'free' ? 'Free' : 'Paid');
const opensLabel = (c) => {
  if (c.access === 'free') return `${c.openCount} topics open in full`;
  if (c.openCount === 0) return 'In production';
  if (c.lockedCount === 0) return `${c.openCount} topics open`;
  return `${c.openCount} open · ${c.lockedCount} locked`;
};
const totals = (t) => ({
  chapters: t.chapters.length,
  topics: t.chapters.reduce((n, c) => n + c.topics.length, 0),
  ready: t.chapters.filter((c) => c.state === 'ready').length,
  videos: t.chapters.reduce((n, c) => n + (c.videosCount || 0), 0),
});

function chapterCard(t, c) {
  return `<article class="ch ${c.access === 'free' ? 'ch--free' : ''}">
    <div class="ch__top"><span class="ch__code">${esc(c.code)}</span></div>
    <h3 class="ch__title">${esc(c.title)}</h3>
    <p class="ch__meta"><strong>${accessLabel(c)}</strong></p>
  </article>`;
}

function stageBlock(t, s) {
  const items = s.codes.map((code) => t.chapters.find((c) => c.code === code)).filter(Boolean);
  if (!items.length) return '';
  // The header always travels with its first row: a page never ends on a header alone.
  const lead = items.slice(0, 2);
  const rest = items.slice(2);
  return `<section class="stage">
    <div class="stage__lead">
      <div class="stage__head">
        <p class="stage__kicker">${esc(s.kicker)}</p>
        <h2 class="stage__label">${esc(s.label)}</h2>
        <p class="stage__desc">${esc(s.desc)}</p>
      </div>
      <div class="stage__cards">${lead.map((c) => chapterCard(t, c)).join('')}</div>
    </div>
    ${rest.length ? `<div class="stage__cards">${rest.map((c) => chapterCard(t, c)).join('')}</div>` : ''}
  </section>`;
}

function html(t) {
  const tt = totals(t);
  const pageUrl = `${SITE_URL}/courses/${t.id}/roadmap/`;
  const chaptersBlock = t.hasChapters
    ? t.stages.map((s) => stageBlock(t, s)).join('')
    : `<section class="stage">
        <div class="stage__head">
          <p class="stage__kicker">Module outline</p>
          <h2 class="stage__label">What the track covers</h2>
          <p class="stage__desc">The chapter list for this track is not set yet. What exists today is the module outline below.</p>
        </div>
        <ol class="mods">${t.modules.map((m) => `<li>${esc(m)}</li>`).join('')}</ol>
      </section>`;

  const stats = t.hasChapters ? 'Full chapter map' : 'Module outline';

  const legend = t.hasChapters
    ? `<ul class="legend">
        <li><span class="dot dot--free"></span>Free chapter — every topic open</li>
        <li><span class="dot dot--paid"></span>Paid chapter — a free preview opens, the rest is locked</li>
      </ul>`
    : '';

  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>${esc(t.title)} — roadmap</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap" rel="stylesheet">
<style>
  @page { size: A4; margin: 14mm 13mm 16mm; }
  :root { --navy:#0a1330; --navy-800:#0f1b3f; --purple:#6d28d9; --purple-700:#5b21b6; --purple-50:#f3efff; --ink:#0c142b; --muted:#566080; --line:#e2e6ef; --gray-50:#f6f7fb; }
  * { box-sizing: border-box; }
  body { margin:0; padding-bottom:7mm; font-family:'Inter', system-ui, sans-serif; color:var(--ink); font-size:9.4pt; line-height:1.45; -webkit-print-color-adjust:exact; print-color-adjust:exact; }
  h1,h2,h3 { font-family:'Montserrat', system-ui, sans-serif; letter-spacing:-0.015em; margin:0; }
  .brandbar { display:flex; justify-content:space-between; align-items:flex-end; border-bottom:2px solid var(--navy); padding-bottom:5px; margin-bottom:14px; }
  .brand { font-family:'Montserrat',sans-serif; font-weight:800; font-size:10.5pt; letter-spacing:0.16em; color:var(--navy); }
  .brand span { color:var(--purple); }
  .brandbar__right { font-family:'IBM Plex Mono',monospace; font-size:7.6pt; color:var(--muted); letter-spacing:0.04em; }
  .head { background:var(--navy); color:#fff; border-radius:12px; padding:10px 15px 10px; margin-bottom:8px; }
  .head__eyebrow { font-family:'IBM Plex Mono',monospace; font-size:7.4pt; letter-spacing:0.16em; text-transform:uppercase; color:#c9b8ff; margin:0 0 5px; }
  .head h1 { font-size:18pt; font-weight:800; color:#fff; line-height:1.1; }
  .head__sub { margin:6px 0 0; font-size:9.6pt; color:#dfe4f2; max-width:60ch; }
  .head__stats { margin:11px 0 0; display:flex; flex-wrap:wrap; gap:6px; }
  .chip { font-size:7.6pt; font-weight:600; letter-spacing:0.04em; border:1px solid rgba(255,255,255,0.28); border-radius:20px; padding:2.5px 8px; color:#fff; }
  .src { font-size:7.6pt; color:var(--muted); margin:-5px 0 9px; }
  .src a { color:var(--purple-700); text-decoration:none; }
  .legend { list-style:none; display:flex; flex-wrap:wrap; gap:3px 16px; margin:0 0 9px; padding:0; font-size:8pt; color:var(--muted); }
  .legend li { display:flex; align-items:center; gap:5px; }
  .dot { width:8px; height:8px; border-radius:2px; display:inline-block; }
  .dot--free { background:var(--purple); } .dot--paid { background:var(--navy); } .dot--build { background:#dde2ec; }
  .stage { margin:0 0 5px; }
  .stage__lead { break-inside:avoid; page-break-inside:avoid; }
  .stage__cards { break-inside:avoid; page-break-inside:avoid; }
  .stage__head { border-left:3px solid var(--purple); padding:0 0 0 9px; margin-bottom:3px; break-after:avoid; }
  .stage__kicker { font-family:'IBM Plex Mono',monospace; font-size:7.2pt; letter-spacing:0.14em; text-transform:uppercase; color:var(--purple); margin:0; }
  .stage__label { font-size:11.4pt; font-weight:700; margin:1px 0 0; }
  .stage__desc { font-size:8.2pt; color:var(--muted); margin:1px 0 0; }
  .stage__cards { display:grid; grid-template-columns:1fr 1fr; gap:4px; }
  .stage__cards > :only-child { grid-column: span 2; }
  .ch { border:1px solid var(--line); border-left:3px solid var(--navy); border-radius:8px; padding:3px 7px 4px; break-inside:avoid; background:#fff; }
  .ch--free { border-left-color:var(--purple); }
  .ch__top { display:flex; justify-content:space-between; align-items:center; gap:6px; }
  .ch__code { font-family:'IBM Plex Mono',monospace; font-size:7.4pt; color:var(--purple); }
  .ch__state { font-size:6.4pt; font-weight:600; letter-spacing:0.06em; text-transform:uppercase; color:var(--purple-700); background:var(--purple-50); border-radius:20px; padding:1px 5px; }
  .ch__title { font-size:8.7pt; font-weight:700; line-height:1.2; margin:1px 0 1px; }
  .ch__meta { font-size:7.8pt; color:var(--muted); margin:0; }
  .ch__meta strong { color:var(--ink); }
  .ch__opens { font-size:7.4pt; color:#8a93a8; margin:1px 0 0; }
  .mods { margin:0; padding-left:16px; }
  .mods li { margin-bottom:3px; }
  .note { font-size:8pt; color:var(--muted); border-top:1px solid var(--line); padding-top:7px; margin-top:4px; }
  .note a { color:var(--purple-700); text-decoration:none; }
  .foot { position:fixed; bottom:0; left:0; right:0; display:flex; justify-content:space-between; font-size:7.2pt; color:#8a93a8; border-top:1px solid var(--line); padding-top:4px; background:#fff; }
</style></head><body>
  <div class="brandbar">
    <div class="brand">AHMED <span>SAMIR</span></div>
    <div class="brandbar__right">Engineering &amp; Development</div>
  </div>
  <header class="head">
    <p class="head__eyebrow">${esc(t.title)} · roadmap</p>
    <h1>The whole path on one page</h1>
    <p class="head__sub">Every chapter in the order the course teaches it, grouped by module.</p>
    <p class="head__stats"><span class="chip">${stats}</span><span class="chip">Arabic and English</span></p>
  </header>
  ${legend}
  <p class="src">${t.note ? esc(t.note) + ' ' : ''}The live, clickable version of this roadmap is at <a href="${pageUrl}">${pageUrl.replace('https://', '')}</a></p>
  ${chaptersBlock}
  <div class="foot"><span>Ahmed Samir — ${esc(t.title)} roadmap</span><span>${pageUrl.replace('https://', '')}</span></div>
</body></html>`;
}

mkdirSync(OUT, { recursive: true });
mkdirSync(HTML_TMP, { recursive: true });
const only = process.argv[2];
for (const t of data.tracks) {
  if (only && t.id !== only) continue;
  const file = join(HTML_TMP, `${t.id}.html`);
  writeFileSync(file, html(t));
  const pdf = join(OUT, `${t.id}-roadmap.pdf`);
  execFileSync('/usr/bin/google-chrome', [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--virtual-time-budget=6000', `--print-to-pdf=${pdf}`, '--no-pdf-header-footer',
    `file://${file}`,
  ], { stdio: 'ignore' });
  console.log('built', pdf);
}
