import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const schema = z.object({
  title: z.string(),
  date: z.coerce.date(),
  url: z.string(),
  description: z.string(),
  image: z.string().optional(),
});

export const collections = {
  projects: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/projects' }), schema }),
  thoughts: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/thoughts' }), schema }),
};
