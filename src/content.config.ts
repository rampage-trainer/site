import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const games = defineCollection({
  // The folder name is the page address and the name of the GitHub repo that holds the releases.
  loader: glob({ base: './src/games', pattern: '*/game.yaml', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) =>
    z.strictObject({
      name: z.string(),
      short: z.string(),
      order: z.number(),
      color: z.string().regex(/^#[0-9a-f]{6}$/i),
      summary: z.string(),
      // Keep quotes around the version in game.yaml, or YAML turns 1.10 into 1.1.
      version: z.string({ error: 'Put the version in quotes, for example "1.10"' }).min(1),
      released: z.coerce.date(),
      icon: image(),
      menus: z.array(z.strictObject({ image: image(), label: z.string().optional() })).min(1),
      builds: z.array(
        z.strictObject({
          name: z.string(),
          build: z.string(),
          status: z.enum(['supported', 'updating', 'unsupported']).default('supported'),
        }),
      ).min(1),
      downloads: z.array(
        z.strictObject({ label: z.string(), file: z.string().optional(), size: z.string().optional(), url: z.string().min(1).optional() })
          .refine((d) => !!d.file !== !!d.url, 'Give each download either "file" or "url"'),
      ).min(1),
      requirements: z.array(z.string()).default([]),
      install: z.array(z.string()).min(1),
      note: z.string().optional(),
      extra: z.strictObject({ title: z.string(), text: z.string(), steps: z.array(z.string()) }).optional(),
      changelog: z.array(z.string()).default([]),
      links: z.array(z.strictObject({ label: z.string(), url: z.url() })).default([]),
    }),
});

export const collections = { games };
