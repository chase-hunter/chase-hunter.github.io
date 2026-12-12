import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const base = {
  title: z.string(),
  date: z.coerce.date(),
  url: z.string(),
  description: z.string(),
  image: z.string().optional(),
};

export const collections = {
  projects: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
    // Ongoing projects (a build log) set `ongoing: true`; `date` is the start and
    // `updated` is the latest entry, which is used for sorting.
    schema: z.object({
      ...base,
      ongoing: z.boolean().default(false),
      updated: z.coerce.date().optional(),
      // For a finished stretch of time, e.g. 2022 to 2025.
      until: z.coerce.date().optional(),
    }),
  }),
};
