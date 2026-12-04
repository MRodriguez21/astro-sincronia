import Link from 'next/link';
import PlanetGlyph from './PlanetGlyph';
import styles from './Logo.module.css';

export default function Logo({ href = '/' }: { href?: string }) {
  return (
    <Link className={styles.logo} href={href} aria-label="AstroSincronía, ir al inicio">
      <span aria-hidden="true" className={styles.word}>
        Astr
        <PlanetGlyph className={styles.planet} />
        <em>Sincronía</em>
      </span>
    </Link>
  );
}
