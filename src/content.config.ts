import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const sesiones = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/sesiones' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    /** Which line diagram represents the session. */
    diagram: z.enum(['natal', 'revolucion', 'sinastria']),
    /** The life moment this session serves, shown under the title. */
    moment: z.string(),
    summary: z.string(),
    duration: z.string(),
    modality: z.string().default('Online, por videollamada'),
    forWhom: z.string(),
    /** PENDIENTE: price is not decided yet. */
    price: z.string().optional(),
    /** Optional scheduler link for this session; falls back to site.bookingUrl. */
    bookingUrl: z.url().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    /** Placeholder articles are listed in development only. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { sesiones, blog };
