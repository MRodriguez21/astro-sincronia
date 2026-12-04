import styles from './PendingNote.module.css';

/** Visible marker for placeholder content that must be replaced before launch. */
export default function PendingNote({ text = 'Texto de ejemplo, pendiente de confirmar.' }: { text?: string }) {
  return <p className={styles.note}>{text}</p>;
}
