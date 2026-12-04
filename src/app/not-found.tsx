import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import styles from './not-found.module.css';

export const metadata: Metadata = { title: 'Página no encontrada' };

export default function NotFound() {
  return (
    <>
      <PageHeader lede="La dirección no existe o cambió de lugar. Puedes volver al inicio o ver las sesiones.">
        Esta página no está en el <em>mapa</em>
      </PageHeader>
      <div className={`wrap ${styles.actions}`}>
        <Link className="button" href="/">
          Volver al inicio
        </Link>
        <Link className="button button--quiet" href="/sesiones/">
          Ver sesiones
        </Link>
      </div>
    </>
  );
}
