/**
 * Content loader: reads the Markdown in src/content, validates its
 * frontmatter with the same schema the site has always used, and renders the
 * body to HTML at build time. Server-only (reads the file system).
 */
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { cache } from 'react';
import matter from 'gray-matter';
import { z } from 'zod';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';

const CONTENT_DIR = path.join(process.cwd(), 'src', 'content');

const sessionSchema = z.object({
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
});

const postSchema = z.object({
  title: z.string(),
  description: z.string(),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  /** Placeholder articles are listed in development only. */
  draft: z.boolean().default(false),
});

export type SessionData = z.infer<typeof sessionSchema>;
export type PostData = z.infer<typeof postSchema>;
export type Entry<T> = { id: string; data: T; html: string };
export type Session = Entry<SessionData>;
export type Post = Entry<PostData>;

const markdown = unified().use(remarkParse).use(remarkRehype).use(rehypeStringify);

async function loadCollection<T>(folder: string, schema: z.ZodType<T>): Promise<Entry<T>[]> {
  const dir = path.join(CONTENT_DIR, folder);
  const files = (await readdir(dir)).filter((file) => file.endsWith('.md'));
  return Promise.all(
    files.map(async (file) => {
      const source = await readFile(path.join(dir, file), 'utf8');
      const { data, content } = matter(source);
      const parsed = schema.safeParse(data);
      if (!parsed.success) {
        throw new Error(`Invalid frontmatter in src/content/${folder}/${file}:\n${z.prettifyError(parsed.error)}`);
      }
      const html = String(await markdown.process(content));
      return { id: file.replace(/\.md$/, ''), data: parsed.data, html };
    }),
  );
}

/** Sessions in their display order. */
export const getSessions = cache(async (): Promise<Session[]> => {
  const sessions = await loadCollection('sesiones', sessionSchema);
  return sessions.sort((a, b) => a.data.order - b.data.order);
});

export const getSession = cache(async (id: string) => (await getSessions()).find((s) => s.id === id));

/** Published posts, newest first. Drafts are visible only in development. */
export const getPosts = cache(async (): Promise<Post[]> => {
  const posts = await loadCollection('blog', postSchema);
  return posts
    .filter((post) => process.env.NODE_ENV === 'development' || !post.data.draft)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
});

export const getPost = cache(async (id: string) => (await getPosts()).find((p) => p.id === id));

export const formatDate = (date: Date) =>
  new Intl.DateTimeFormat('es', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
