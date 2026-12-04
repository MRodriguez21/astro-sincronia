import type { ReactNode } from 'react';
import styles from './PageHeader.module.css';

type Props = {
  /** The page title (h1). */
  children: ReactNode;
  lede?: string;
  /** Extra content under the lede. */
  after?: ReactNode;
};

export default function PageHeader({ children, lede, after }: Props) {
  return (
    <header className={`${styles.header} wrap`}>
      <h1>{children}</h1>
      {lede && <p className={styles.lede}>{lede}</p>}
      {after}
    </header>
  );
}
