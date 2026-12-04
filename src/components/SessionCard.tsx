import Link from 'next/link';
import SessionDiagram from './SessionDiagram';
import type { Session } from '@/lib/content';
import { pending, PENDING_TITLE } from '@/lib/pending';
import styles from './SessionCard.module.css';

type Props = {
  session: Session;
  headingLevel?: 'h2' | 'h3';
};

export default function SessionCard({ session, headingLevel: Heading = 'h3' }: Props) {
  const { title, diagram, moment, summary, duration, modality, forWhom } = session.data;
  const time = pending(duration);
  // The card keeps the first clause ("Online"); the section text and the detail page give the full modality.
  const modalityShort = modality.split(',')[0];

  return (
    <article className={styles.session}>
      <div className={styles.inner}>
        <div className={styles.figure}>
          <SessionDiagram kind={diagram} />
        </div>

        <div className={styles.body}>
          <Heading className={styles.title}>{title}</Heading>
          <p className={styles.moment}>{moment}</p>
          <p className={styles.summary}>{summary}</p>
          <p className={styles.for}>
            <span>Para quién:</span> {forWhom}
          </p>

          <dl className={styles.facts}>
            <div>
              <dt>Duración</dt>
              <dd className={time.pending ? 'pending' : undefined} title={time.pending ? PENDING_TITLE : undefined}>
                {time.text}
              </dd>
            </div>
            <div>
              <dt>Modalidad</dt>
              <dd>{modalityShort}</dd>
            </div>
          </dl>

          <Link className={`button button--quiet ${styles.action}`} href={`/sesiones/${session.id}/`}>
            Ver detalles y reservar<span className="visually-hidden">: {title}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
