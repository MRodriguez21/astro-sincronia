import Link from 'next/link';
import Logo from './Logo';
import { site } from '@/config/site';
import styles from './Footer.module.css';

const social = site.social.filter((item) => item.url);
// The FAQ gets its fuller footer label below.
const footerNav = site.nav.filter((item) => item.href !== '/preguntas-frecuentes/');

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.brand}>
          <Logo />
          <p>Astrología psicológica y evolutiva para conocerte con calma.</p>
        </div>

        <nav aria-label="Pie de página">
          <ul>
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/preguntas-frecuentes/">Preguntas frecuentes y contacto</Link>
            </li>
          </ul>
        </nav>

        <div>
          <ul>
            <li>
              <Link href="/privacidad/">Política de privacidad</Link>
            </li>
            <li>
              <Link href="/aviso-etico/">Aviso ético de consulta</Link>
            </li>
            {social.map((item) => (
              <li key={item.label}>
                <a href={item.url} rel="me noopener" target="_blank">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className={styles.ethics}>
          La astrología es una herramienta de autoconocimiento. No sustituye la atención médica, psicológica, legal ni
          financiera, ni predice hechos concretos.
        </p>

        <p className={styles.legal}>
          © {year} {site.name}
        </p>
      </div>
    </footer>
  );
}
