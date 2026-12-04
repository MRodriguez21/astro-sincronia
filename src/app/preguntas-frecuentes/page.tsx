import PageHeader from '@/components/PageHeader';
import { site } from '@/config/site';
import { pageMetadata } from '@/lib/metadata';
import OpenFromHash from './OpenFromHash';
import styles from './page.module.css';

export const metadata = pageMetadata({
  title: 'Preguntas frecuentes y contacto',
  description:
    'Respuestas claras sobre las sesiones de astrología psicológica: hora de nacimiento, modalidad online, grabación y reservas.',
  path: '/preguntas-frecuentes/',
});

const faqs: { id?: string; q: string; a: string }[] = [
  {
    id: 'hora-de-nacimiento',
    q: '¿Qué pasa si no sé mi hora exacta de nacimiento?',
    a: 'Podemos trabajar igual. Sin la hora exacta no es posible calcular con precisión el ascendente ni las casas, así que la lectura se centra en los planetas y sus relaciones. Si tienes una hora aproximada, también sirve como referencia; te recomiendo buscarla en tu partida o acta de nacimiento.',
  },
  {
    q: '¿La astrología predice el futuro?',
    a: 'En mi forma de trabajar, no. Uso la carta natal como un mapa psicológico para comprender patrones, ciclos y recursos. Las decisiones siempre son tuyas.',
  },
  {
    q: '¿Cómo son las sesiones?',
    a: 'Son online, por videollamada. Antes de la sesión te pido tus datos de nacimiento y las preguntas que quieras explorar. Después recibes la grabación.',
  },
  {
    q: '¿Puedo pedir una sinastría sin la otra persona?',
    a: 'Sí, puede ser una sesión individual. En ese caso te pido que la otra persona esté de acuerdo con que hablemos de su carta.',
  },
  {
    q: '¿Cómo se paga una sesión?',
    a: '[PENDIENTE] Medios de pago y política de cancelación por confirmar.',
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHeader lede="Si tu duda no está aquí, escríbeme y te respondo personalmente.">
        Preguntas <em>frecuentes</em>
      </PageHeader>

      <section className={`wrap ${styles.faq}`} aria-label="Preguntas frecuentes">
        {faqs.map(({ id, q, a }) => (
          <details key={q} className={styles.item} id={id}>
            <summary>{q}</summary>
            <p className={a.startsWith('[PENDIENTE]') ? 'pending' : undefined}>{a.replace('[PENDIENTE] ', '')}</p>
          </details>
        ))}
      </section>
      <OpenFromHash />

      <section className={`wrap ${styles.contact}`} id="contacto" aria-labelledby="contacto-title">
        <h2 id="contacto-title">Escríbeme</h2>
        <p>
          Para dudas sobre las sesiones o colaboraciones: <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </section>
    </>
  );
}
