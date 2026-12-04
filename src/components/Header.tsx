'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type FocusEvent } from 'react';
import Logo from './Logo';
import { site } from '@/config/site';
import styles from './Header.module.css';

export default function Header() {
  const pathname = usePathname();
  // trailingSlash is on, but normalise anyway so "/sesiones" and "/sesiones/" match.
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const isCurrent = (href: string) => (href === '/' ? path === '/' : path.startsWith(href));
  // On the home page the hero owns the one filled button; the header CTA steps back to outline.
  const isHome = path === '/';

  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  // Close the menu after navigating to another page.
  const [lastPath, setLastPath] = useState(path);
  if (lastPath !== path) {
    setLastPath(path);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    // Close when the visitor taps outside the menu.
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!navRef.current?.contains(target) && !toggleRef.current?.contains(target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  // Close when focus leaves the menu (tabbing out).
  const onFocusOut = (event: FocusEvent<HTMLElement>) => {
    const next = event.relatedTarget as Node | null;
    if (open && next && !navRef.current?.contains(next) && next !== toggleRef.current) setOpen(false);
  };

  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.inner}`}>
        <Logo />

        <button
          ref={toggleRef}
          className={styles.toggle}
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span>Menú</span>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M4 8h16M4 16h16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        <nav ref={navRef} id="site-nav" className={styles.nav} aria-label="Principal" data-open={open} onBlur={onFocusOut}>
          <ul>
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link className={isHome ? 'button button--quiet' : 'button'} href="/sesiones/#reservar">
            Agendar lectura
          </Link>
        </nav>
      </div>
    </header>
  );
}
