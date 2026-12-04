/**
 * Scheduler embed. Accepts a Calendly or Cal.com link (site.bookingUrl or a
 * per-session override). Until one is configured, shows a contact fallback
 * so the visitor still has a way to book.
 */
import { site } from '@/config/site';
import styles from './BookingEmbed.module.css';

function embedSrc(link: string): string | null {
  try {
    const parsed = new URL(link);
    if (parsed.hostname.endsWith('calendly.com')) {
      parsed.searchParams.set('hide_gdpr_banner', '1');
      parsed.searchParams.set('primary_color', '2c5282');
      parsed.searchParams.set('text_color', '13294b');
      parsed.searchParams.set('background_color', 'f6f5f2');
    } else if (parsed.hostname.endsWith('cal.com')) {
      parsed.searchParams.set('embed', 'true');
      parsed.searchParams.set('theme', 'light');
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export default function BookingEmbed({
  url = site.bookingUrl,
  title = 'Calendario de reservas',
}: {
  url?: string;
  title?: string;
}) {
  const src = url ? embedSrc(url) : null;

  if (src) return <iframe className={styles.booking} src={src} title={title} loading="lazy" />;

  return (
    <div className={styles.fallback}>
      <p>
        El calendario en línea estará disponible muy pronto. Mientras tanto, escríbeme a{' '}
        <a href={`mailto:${site.email}?subject=Quiero%20agendar%20una%20lectura`}>{site.email}</a> con la sesión que te
        interesa y te propongo horarios.
      </p>
    </div>
  );
}
