'use client';

import { useState, type FormEvent } from 'react';
import { site } from '@/config/site';
import styles from './Newsletter.module.css';

const connected = Boolean(site.newsletterAction);
const helper = connected ? 'Puedes darte de baja cuando quieras.' : 'Las suscripciones abren muy pronto. Gracias por tu interés.';
const errorText = 'Escribe un correo con el formato nombre@correo.com.';

export default function Newsletter() {
  const [invalid, setInvalid] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    const input = event.currentTarget.elements.namedItem('email') as HTMLInputElement | null;
    if (input && !input.checkValidity()) {
      event.preventDefault();
      setInvalid(true);
      return;
    }
    setInvalid(false);
  };

  return (
    <section className={styles.newsletter} id="notas" aria-labelledby="notas-title">
      <div className="wrap">
        <div className="rule-head">
          <h2 id="notas-title">
            Notas para cada <em>lunación</em>
          </h2>
        </div>

        <div className={styles.inner}>
          <p className={styles.copy}>Recibe reflexiones astrológicas sin ruido, directo en tu correo.</p>

          <form
            className={styles.form}
            method={connected ? 'post' : undefined}
            action={connected ? site.newsletterAction : undefined}
            onSubmit={onSubmit}
            noValidate
          >
            <label htmlFor="newsletter-email">Tu correo electrónico</label>
            <div className={styles.row}>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                required
                placeholder="nombre@correo.com"
                aria-describedby="newsletter-status"
                aria-invalid={invalid || undefined}
                disabled={!connected}
                // Once the visitor fixes the address, the error goes away right away.
                onInput={(event) => {
                  if (invalid && event.currentTarget.checkValidity()) setInvalid(false);
                }}
              />
              <button className="button" type="submit" disabled={!connected}>
                Suscribirme
              </button>
            </div>
            {/* Announced once through role="alert"; focus stays where the visitor is. */}
            <p
              id="newsletter-status"
              className={styles.status}
              data-state={invalid ? 'error' : connected ? undefined : 'info'}
              role={invalid ? 'alert' : undefined}
            >
              {invalid ? errorText : helper}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
