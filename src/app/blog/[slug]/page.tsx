import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatDate, getPost, getPosts } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';
import styles from './page.module.css';

type Props = { params: Promise<{ slug: string }> };

// Only published posts (plus drafts in development) exist; any other slug is a 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPosts()).map((post) => ({ slug: post.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return pageMetadata({ title: post.data.title, description: post.data.description, path: `/blog/${post.id}/` });
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const { title, pubDate, updatedDate } = post.data;

  return (
    <article className={`wrap ${styles.article}`}>
      <header className={styles.header}>
        <Link className={styles.back} href="/blog/">
          Bitácora astral
        </Link>
        <h1>{title}</h1>
        <p className={styles.meta}>
          <time dateTime={pubDate.toISOString()}>{formatDate(pubDate)}</time>
          {updatedDate && <span>, actualizado el {formatDate(updatedDate)}</span>}
        </p>
      </header>

      {/* Body rendered from the post's Markdown at build time. */}
      <div className={`prose ${styles.body}`} dangerouslySetInnerHTML={{ __html: post.html }} />

      <aside className={styles.cta} aria-label="Siguiente paso">
        <p>¿Quieres ver cómo se expresa esto en tu propia carta?</p>
        <Link className="button" href="/sesiones/">
          Explorar mis sesiones
        </Link>
      </aside>
    </article>
  );
}
