import PageHeader from '@/components/PageHeader';
import SessionCard from '@/components/SessionCard';
import BookingEmbed from '@/components/BookingEmbed';
import { getSessions } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';
import styles from './page.module.css';

export const metadata = pageMetadata({
  title: 'Sesiones y reservas',
  description:
    'Carta natal, Revolución Solar y Tránsitos, y Sinastría: sesiones online de astrología psicológica. Cómo funcionan y cómo reservar.',
  path: '/sesiones/',
});

const steps = [
  {
    title: 'Eliges tu sesión y reservas',
    text: 'Escoges la lectura que corresponde a tu momento y un horario en el calendario, en tu propia zona horaria.',
  },
  {
    title: 'Me envías tus datos de nacimiento',
    text: 'Fecha, hora exacta y lugar de nacimiento, y una o dos preguntas que quieras explorar. Con eso preparo tu carta.',
  },
  {
    title: 'Nos encontramos por videollamada',
    text: 'Conversamos sobre tu carta con calma y en un lenguaje claro. Puedes preguntar todo lo que necesites.',
  },
  {
    title: 'Recibes la grabación',
    text: 'Te envío la grabación de la sesión para que puedas volver a escucharla cuando quieras.',
  },
];

export default async function SessionsPage() {
  const sessions = await getSessions();

  return (
    <>
      <PageHeader lede="Tres lecturas online para distintos momentos de tu vida. Aquí te cuento cómo funciona cada sesión y puedes reservar tu horario.">
        Sesiones de astrología <em>psicológica</em>
      </PageHeader>

      <section className="wrap" aria-label="Sesiones disponibles">
        <div className={styles.grid}>
          {sessions.map((session) => (
            <SessionCard key={session.id} session={session} headingLevel="h2" />
          ))}
        </div>
      </section>

      <section className={`wrap ${styles.process}`} id="como-funciona" aria-labelledby="como-funciona-title">
        <h2 id="como-funciona-title">
          Cómo funciona una <em>sesión</em>
        </h2>
        <ol className={styles.steps}>
          {steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`wrap ${styles.booking}`} id="reservar" aria-labelledby="reservar-title">
        <h2 id="reservar-title">
          Agendar <em>lectura</em>
        </h2>
        <p className={styles.bookingLede}>
          Elige el día y la hora que te queden mejor. Recibirás la confirmación y los pasos siguientes en tu correo.
        </p>
        <BookingEmbed />
      </section>
    </>
  );
}
