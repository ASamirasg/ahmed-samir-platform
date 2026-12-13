import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const u = site ? new URL(site) : null;
  const base = u ? u.origin + u.pathname.replace(/\/$/, '') : '';
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap-index.xml\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
