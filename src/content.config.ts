import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  // Files live in en/ and ar/ folders; the language is a field, so the URL slug
  // stays clean: /articles/gpon-vs-xgs-pon/ rather than /articles/en/gpon-vs-xgs-pon/.
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/articles',
    generateId: ({ entry }) => entry.replace(/\.md$/, '').replace(/^(en|ar)\//, ''),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum([
      'access-360',
      'core-360',
      'data-analysis',
      'design-tools',
      'project-management',
      'telecommunications',
      'engineering-technology',
    ]),
    tags: z.array(z.string()).default([]),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    lang: z.enum(['en', 'ar']).default('en'),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
  }),
});

export const collections = { articles };
