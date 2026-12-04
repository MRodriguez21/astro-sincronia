import PageHeader from '@/components/PageHeader';
import PendingNote from '@/components/PendingNote';
import { site } from '@/config/site';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({ title: 'Política de privacidad', path: '/privacidad/' });

export default function PrivacyPage() {
  return (
    <>
      <PageHeader>
        Política de <em>privacidad</em>
      </PageHeader>
      <div className="wrap prose">
        <PendingNote text="Pendiente: redactar con asesoría legal según el país de residencia de la autora o el autor." />
        <p>Esta página describirá qué datos se recogen y para qué:</p>
        <ul>
          <li>Datos de nacimiento, usados solo para preparar tu lectura.</li>
          <li>Correo electrónico, para confirmar reservas y, si te suscribes, enviarte las notas de cada lunación.</li>
          <li>Grabaciones de las sesiones: cómo se guardan, por cuánto tiempo y cómo pedir que se borren.</li>
          <li>Proveedores externos: calendario de reservas, correo y analítica.</li>
        </ul>
        <p>
          Para cualquier consulta sobre tus datos: <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>
    </>
  );
}
