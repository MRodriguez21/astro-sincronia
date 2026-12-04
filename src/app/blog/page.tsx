import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { formatDate, getPosts } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';
import styles from './page.module.css';

export const metadata = pageMetadata({
  title: 'Bitácora Astral',
  description: 'Artículos sobre tránsitos, lunaciones y arquetipos, leídos con una mirada psicológica y evolutiva.',
  path: '/blog/',
});

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <>
      <PageHeader lede="Tránsitos, lunaciones y arquetipos, explicados con calma y sin fatalismos.">
        Bitácora <em>astral</em>
      </PageHeader>

      <section className="wrap" aria-label="Artículos">
        {posts.length > 0 ? (
          <ol className={styles.posts}>
            {posts.map((post) => (
              <li key={post.id}>
                <article className={styles.item}>
                  <time dateTime={post.data.pubDate.toISOString()}>{formatDate(post.data.pubDate)}</time>
                  <h2>
                    <Link href={`/blog/${post.id}/`}>{post.data.title}</Link>
                  </h2>
                  <p>{post.data.description}</p>
                  {post.data.draft && <p className={styles.draft}>Borrador, solo visible en desarrollo.</p>}
                </article>
              </li>
            ))}
          </ol>
        ) : (
          <div className={styles.empty}>
            <p>Los primeros artículos de la bitácora están en camino.</p>
            <Link className="button" href="/#notas">
              Avísame cuando se publiquen
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
