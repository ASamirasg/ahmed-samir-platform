const rawBase = import.meta.env.BASE_URL || '/';
const base = rawBase.replace(/\/+$/, '');

/** Prefix an internal path with the configured base path (GitHub Pages subpaths). */
export function url(path = '/'): string {
  if (/^(https?:|mailto:|tel:|#|\/\/)/i.test(path)) return path;
  const p = path.startsWith('/') ? path : `/${path}`;
  const full = `${base}${p}`;
  return full === '' ? '/' : full;
}

/** Absolute URL for canonical / Open Graph tags. */
export function absoluteUrl(path = '/', site?: URL | undefined): string {
  const origin = site ? site.origin : 'https://example.github.io';
  const b = site && site.pathname !== '/' ? site.pathname.replace(/\/+$/, '') : '';
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${origin}${b}${p}`;
}
