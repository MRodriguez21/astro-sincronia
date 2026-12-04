import styles from './PlanetGlyph.module.css';

/**
 * The ringed planet that replaces the "o" in the AstroSincronía wordmark.
 * Fine-line drawing; the sphere is filled with --glyph-bg so the back of
 * the ring passes behind it.
 */
export default function PlanetGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <g transform="rotate(-16 12 12)" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round">
        <path d="M1.2 12 A10.8 3.3 0 0 1 22.8 12" />
        <circle cx="12" cy="12" r="6.9" className={styles.sphere} />
        <path d="M22.8 12 A10.8 3.3 0 0 1 1.2 12" />
      </g>
    </svg>
  );
}
