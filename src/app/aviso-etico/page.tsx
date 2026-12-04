import PageHeader from '@/components/PageHeader';
import PendingNote from '@/components/PendingNote';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({ title: 'Aviso ético de consulta', path: '/aviso-etico/' });

export default function EthicsPage() {
  return (
    <>
      <PageHeader>
        Aviso ético de <em>consulta</em>
      </PageHeader>
      <div className="wrap prose">
        <PendingNote text="Borrador. Revisar y confirmar con la autora o el autor antes de publicar." />
        <p>
          Las sesiones de AstroSincronía usan la astrología como una herramienta simbólica de autoconocimiento y
          reflexión personal.
        </p>
        <ul>
          <li>No sustituyen la atención médica, psicológica, psiquiátrica, legal ni financiera.</li>
          <li>No predicen hechos concretos ni toman decisiones por ti.</li>
          <li>Si atraviesas una crisis o un riesgo para tu salud, busca atención profesional o servicios de emergencia.</li>
          <li>Todo lo que compartes en una sesión es confidencial.</li>
          <li>Para leer la carta de otra persona, pido su consentimiento.</li>
        </ul>
      </div>
    </>
  );
}
