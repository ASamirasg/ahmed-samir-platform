import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// BASE_PATH / SITE_URL are supplied by the GitHub Actions workflow so the same
// source builds correctly for a project page (user.github.io/repo) or a user site.
const base = process.env.BASE_PATH || '/';
const site = process.env.SITE_URL || 'https://ahmed-samir.github.io';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap({ filter: (page) => !page.includes('/board') })],
});
