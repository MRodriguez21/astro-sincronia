/**
 * Home: "La lámina de efemérides".
 * The page read as an ephemeris plate: the sky framed as a plate,
 * hairline-ruled section titles, lavender session cards with the
 * diagram set in its own plate.
 */
import Link from 'next/link';
import SkyWheel from '@/components/SkyWheel';
import SessionCard from '@/components/SessionCard';
import Newsletter from '@/components/Newsletter';
import PendingNote from '@/components/PendingNote';
import PlanetGlyph from '@/components/PlanetGlyph';
import { site } from '@/config/site';
import { getSessions } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';
import styles from './page.module.css';

export const metadata = pageMetadata({ path: '/' });

export default async function HomePage() {
  const sessions = await getSessions();

  return (
    <>
      <section className={`${styles.hero} wrap`} aria-labelledby="hero-title">
        <div className={styles.heroCopy}>
          <h1 id="hero-title">
            Conócete a través del cielo bajo el que <em>naciste</em>.
          </h1>
          <p className={styles.heroLede}>
            Leo tu carta natal con una mirada psicológica y evolutiva: para entender tus patrones, tus ciclos y lo que
            hoy te pide crecer. Sesiones online, en un lenguaje claro y sin fatalismos.
          </p>
          <a className="button" href="#sesiones">
            Ver las sesiones
          </a>
        </div>
        <div className={styles.plate}>
          <SkyWheel builtAt={new Date().toISOString()} />
        </div>
      </section>

      <section className={`${styles.sessions} wrap`} id="sesiones" aria-labelledby="sesiones-title">
        <div className="rule-head">
          <h2 id="sesiones-title">
            Elige la lectura según el <em>momento</em> que vives
          </h2>
        </div>
        <div className={styles.sectionLede}>
          <p>
            Todas las sesiones son online, por videollamada, y quedan grabadas para que puedas volver a escucharlas con
            calma. La lectura no predice hechos: te ayuda a comprenderte.
          </p>
          <p>
            Solo necesitas tu fecha, hora y lugar de nacimiento.{' '}
            <Link href="/preguntas-frecuentes/#hora-de-nacimiento">¿No sabes tu hora exacta?</Link>
          </p>
        </div>

        <div className={styles.sessionsGrid}>
          {sessions.map((session) => (
            <SessionCard key={session.id} session={session} />
          ))}
        </div>
      </section>

      <section className={`${styles.about} wrap`} id="sobre-mi" aria-labelledby="sobre-mi-title">
        <div className="rule-head">
          <h2 id="sobre-mi-title">
            Entre la psicología y el <em>cielo</em>
          </h2>
        </div>
        <div className={styles.aboutBox}>
          <div className={styles.portrait}>
            <PlanetGlyph className={styles.portraitGlyph} />
            <p>Retrato pendiente: una foto cálida, con luz natural.</p>
          </div>

          <div className={styles.aboutText}>
            <PendingNote text="Historia de ejemplo. Reemplazar por la biografía real." />
            <div className="prose">
              <p>
                Soy <span className="pending">{site.practitioner}</span>. Llegué a la astrología buscando un lenguaje
                para entender mis propios ciclos, y la psicología me dio herramientas para acompañar los de otras
                personas.
              </p>
              <p>
                En mis sesiones la carta natal no es un pronóstico: es un mapa para conversar sobre quién eres, qué se
                repite en tu vida y hacia dónde quieres crecer.
              </p>
            </div>

            <h3 className={styles.subhead}>Formación</h3>
            <ul className={styles.training}>
              <li className="pending">Formación en psicología</li>
              <li className="pending">Formación en astrología psicológica y evolutiva</li>
              <li className="pending">Años de práctica y supervisión</li>
            </ul>

            <Link className={styles.aboutLink} href="/sesiones/#como-funciona">
              Cómo es una sesión conmigo
            </Link>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
