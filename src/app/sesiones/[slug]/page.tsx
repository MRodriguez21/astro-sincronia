import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SessionDiagram from '@/components/SessionDiagram';
import BookingEmbed from '@/components/BookingEmbed';
import { site } from '@/config/site';
import { getSession, getSessions } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';
import { pending, PENDING_TITLE } from '@/lib/pending';
import styles from './page.module.css';

type Props = { params: Promise<{ slug: string }> };

// Only the sessions in src/content/sesiones exist; any other slug is a 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getSessions()).map((session) => ({ slug: session.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const session = await getSession((await params).slug);
  if (!session) return {};
  return pageMetadata({ title: session.data.title, description: session.data.summary, path: `/sesiones/${session.id}/` });
}

export default async function SessionPage({ params }: Props) {
  const session = await getSession((await params).slug);
  if (!session) notFound();

  const { title, diagram, moment, summary, duration, modality, forWhom, price, bookingUrl } = session.data;
  const time = pending(duration);
  const cost = price ? pending(price) : null;

  return (
    <article>
      <header className={`wrap ${styles.header}`}>
        <Link className={styles.back} href="/sesiones/">
          Todas las sesiones
        </Link>
        <div className={styles.grid}>
          <div>
            <h1>{title}</h1>
            <p className={styles.moment}>{moment}</p>
            <p className={styles.summary}>{summary}</p>
            <a className="button" href="#reservar">
              Reservar esta sesión
            </a>
          </div>
          <div className={styles.card}>
            <SessionDiagram kind={diagram} />
            <dl>
              <div>
                <dt>Duración</dt>
                <dd className={time.pending ? 'pending' : undefined} title={time.pending ? PENDING_TITLE : undefined}>
                  {time.text}
                </dd>
              </div>
              <div>
                <dt>Modalidad</dt>
                <dd>{modality}</dd>
              </div>
              <div>
                <dt>Para quién</dt>
                <dd>{forWhom}</dd>
              </div>
              <div>
                <dt>Inversión</dt>
                {cost ? (
                  <dd className={cost.pending ? 'pending' : undefined}>{cost.text}</dd>
                ) : (
                  <dd className="pending" title={PENDING_TITLE}>
                    Por confirmar
                  </dd>
                )}
              </div>
            </dl>
          </div>
        </div>
      </header>

      {/* Body rendered from the session's Markdown at build time. */}
      <div className={`wrap prose ${styles.body}`} dangerouslySetInnerHTML={{ __html: session.html }} />

      <section className={`wrap ${styles.booking}`} id="reservar" aria-labelledby="reservar-title">
        <h2 id="reservar-title">
          Reservar <em>{title}</em>
        </h2>
        <BookingEmbed url={bookingUrl ?? site.bookingUrl} title={`Calendario de reservas: ${title}`} />
      </section>
    </article>
  );
}
