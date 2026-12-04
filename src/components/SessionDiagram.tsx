/**
 * Fine-line diagram that explains each session type at a glance:
 * one chart (natal), a chart with the Sun returning (solar return),
 * two charts in dialogue (synastry).
 */
import type { SessionData } from '@/lib/content';
import styles from './SessionDiagram.module.css';

const f = (n: number) => Math.round(n * 100) / 100;
const spokes = (cx: number, cy: number, r1: number, r2: number) =>
  Array.from({ length: 12 }, (_, i) => {
    const a = (i * 30 * Math.PI) / 180;
    return { x1: f(cx + r1 * Math.cos(a)), y1: f(cy + r1 * Math.sin(a)), x2: f(cx + r2 * Math.cos(a)), y2: f(cy + r2 * Math.sin(a)) };
  });

export default function SessionDiagram({ kind, className }: { kind: SessionData['diagram']; className?: string }) {
  return (
    <svg
      className={[styles.diagram, className].filter(Boolean).join(' ')}
      viewBox="0 0 160 96"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
        {kind === 'natal' && (
          <>
            <circle cx="80" cy="48" r="38" />
            <circle cx="80" cy="48" r="28" />
            <circle cx="80" cy="48" r="7" strokeOpacity="0.5" />
            {spokes(80, 48, 28, 38).map((s, i) => (
              <line key={i} {...s} />
            ))}
            <circle cx="62" cy="38" r="3.2" fill="currentColor" />
            <circle cx="94" cy="60" r="3.2" />
            <line x1="62" y1="38" x2="94" y2="60" strokeDasharray="2 3" strokeOpacity="0.6" />
          </>
        )}
        {kind === 'revolucion' && (
          <>
            <circle cx="80" cy="50" r="30" />
            <circle cx="80" cy="50" r="21" />
            {spokes(80, 50, 21, 30).map((s, i) => (
              <line key={i} {...s} />
            ))}
            <path d="M 120 50 A 40 40 0 1 1 108.3 21.7" strokeOpacity="0.7" />
            <path d="M 103.4 22.2 L 108.3 21.7 L 108.8 26.6" strokeOpacity="0.7" />
            <circle cx="80" cy="20" r="5.5" fill="var(--diagram-bg, var(--color-surface))" />
            <circle cx="80" cy="20" r="1.4" fill="currentColor" />
          </>
        )}
        {kind === 'sinastria' && (
          <>
            <circle cx="60" cy="48" r="34" />
            <circle cx="60" cy="48" r="25" strokeOpacity="0.55" />
            <circle cx="100" cy="48" r="34" />
            <circle cx="100" cy="48" r="25" strokeOpacity="0.55" />
            <circle cx="68" cy="28" r="3.2" fill="currentColor" />
            <circle cx="93" cy="69" r="3.2" fill="currentColor" />
            <line x1="68" y1="28" x2="93" y2="69" strokeDasharray="2 3" strokeOpacity="0.6" />
          </>
        )}
      </g>
    </svg>
  );
}
